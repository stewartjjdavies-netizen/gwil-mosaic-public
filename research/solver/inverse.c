// How much smaller is the search if every position is also looked up as its inverse?
// Counts positions opened. It is written for counting, not speed, so its times say nothing about a finished version.
// gcc -O3 -march=native inverse.c -o inverse && ./inverse <depth> <first seed> <cubes> [turns, 40 if left out]
#include "../../solver/exact.c"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
static void*slurp(const char*f){FILE*h=fopen(f,"rb");if(!h){puts(f);exit(1);}fseek(h,0,2);long n=ftell(h);rewind(h);void*p=malloc(n);if(fread(p,1,n,h)!=(size_t)n)exit(1);fclose(h);return p;}
// The cube seen along each of the three axes, as pieces.
typedef struct{int8_t p[8],o[8],e[12],f[12];}Q;typedef struct{Q q[3];}C;
static int16_t ti[2187],fi[2048],si[4096];
static int kt(const Q*q){int r=0;for(int i=0;i<7;i++)r=r*3+q->o[i];return r;}
static int kf(const Q*q){int r=0;for(int i=0;i<11;i++)r=r*2+q->f[i];return r;}
static int ks(const Q*q){int r=0;for(int i=0;i<12;i++)if(q->e[i]>=8)r|=1<<i;return r;}
static void mv(Q*q,int m){for(int k=0;k<=m%3;k++){Q a=*q;int f=m/3;for(int i=0;i<8;i++){q->p[i]=a.p[Cp[f][i]];q->o[i]=(a.o[Cp[f][i]]+Co[f][i])%3;}for(int i=0;i<12;i++){q->e[i]=a.e[Ep[f][i]];q->f[i]=(a.f[Ep[f][i]]+Eo[f][i])&1;}}}
static void inv(const Q*a,Q*b){for(int i=0;i<8;i++){b->p[a->p[i]]=i;b->o[a->p[i]]=(3-a->o[i])%3;}for(int i=0;i<12;i++){b->e[a->e[i]]=i;b->f[a->e[i]]=a->f[i];}}
static const Q id={{0,1,2,3,4,5,6,7},{0},{0,1,2,3,4,5,6,7,8,9,10,11},{0}};
// Learn how the tables number each pattern by walking them and the pieces together.
static void learn(int16_t*map,int n,int(*key)(const Q*),uint16_t*next,int from,int size){memset(map,-1,2*n);Q*list=malloc(size*sizeof(Q));int*at=malloc(4*size),c=1;list[0]=id;at[0]=from;map[key(&id)]=from;for(int i=0;i<c;i++)for(int m=0;m<18;m++){Q q=list[i];mv(&q,m);int k=key(&q),v=next[at[i]*18+m];if(map[k]<0){map[k]=v;list[c]=q;at[c++]=v;}else if(map[k]!=v){puts("numbering clash");exit(1);}}if(c!=size){printf("numbering %d of %d\n",c,size);exit(1);}}
static int look(const C*c,int*h){N n;int top=0,low=99;for(int a=0;a<3;a++){n.t[a]=ti[kt(&c->q[a])];n.f[a]=fi[kf(&c->q[a])];n.s[a]=si[ks(&c->q[a])];h[a]=H(&n,a);if(h[a]>top)top=h[a];if(h[a]<low)low=h[a];}return top&&top==low?top+1:top;}
static void flip(const C*a,C*b){for(int i=0;i<3;i++)inv(&a->q[i],&b->q[i]);}
static uint64_t opened;static int mode; // 0 as now, 1 look both up, 2 also carry on from whichever looks harder
static int walk(const C*c,int left,int last,int other){
  if(!left)return !memcmp(&c->q[0],&id,sizeof id);
  for(int f=0;f<6;f++){if(f==last||(last>=3&&f==last-3))continue;for(int p=0;p<3;p++){int m=3*f+p,h[3],g[3];C d=*c,e;for(int a=0;a<3;a++)mv(&d.q[a],rm[a][m]);
    if(look(&d,h)>=left)continue;int swap=0;if(mode){flip(&d,&e);if(look(&e,g)>=left)continue;swap=mode==2&&g[0]+g[1]+g[2]>h[0]+h[1]+h[2];}
    opened++;if(swap?walk(&e,left-1,other,f):walk(&d,left-1,f,other))return 1;}}
  return 0;}
int main(int c,char**v){int D=atoi(v[1]),seed=atoi(v[2]),K=atoi(v[3]),L=c>4?atoi(v[4]):40;setup(slurp("dist.bin"),slurp("cls.bin"),slurp("small.bin"));begin();
 learn(ti,2187,kt,tm,hs[0],2187);learn(fi,2048,kf,fm,hs[1],2048);learn(si,4096,ks,sm,hs[2],495);
 double t[4]={0};for(int k=0;k<K;k++){srand(seed+k);C s={{id,id,id}},r;for(int i=0,l=-1;i<L;i++){int m;do m=rand()%18;while(m/3==l);l=m/3;for(int a=0;a<3;a++)mv(&s.q[a],rm[a][m]);}flip(&s,&r);
  // Short scrambles: all four must find the same shortest length.
  if(L<=20){int got[4];for(int w=0;w<4;w++){mode=w<2?0:w-1;int d=0;while(!walk(w==1?&r:&s,d,9,9))d++;got[w]=d;}if(got[0]!=got[1]||got[0]!=got[2]||got[0]!=got[3]||got[0]>L){puts("DISAGREE");return 1;}continue;}
  uint64_t n[4];int hit[4];mode=0;for(int w=0;w<2;w++){opened=0;hit[w]=walk(w?&r:&s,D,9,9);n[w]=opened;}for(mode=1;mode<3;mode++){opened=0;hit[mode+1]=walk(&s,D,9,9);n[mode+1]=opened;}
  if(hit[0]!=hit[1]||hit[0]!=hit[2]||hit[0]!=hit[3]){puts("DISAGREE");return 1;}
  {double best=n[0]<n[1]?n[0]:n[1];t[0]+=n[0];t[1]+=best;t[2]+=n[2];t[3]+=n[3];}printf("%d%c:%.2f/%.2f/%.2f/%.2f ",seed+k,hit[0]?'+':'-',n[0]/1e6,n[1]/1e6,n[2]/1e6,n[3]/1e6);}
 if(L>20)printf("\nTOTAL millions opened: cube only %.1f | easier way (now) %.1f | both looked up %.1f | both, choosing each step %.1f\n",t[0]/1e6,t[1]/1e6,t[2]/1e6,t[3]/1e6);else printf("%d cubes of %d turns: all four find the same shortest length\n",K,L);}
