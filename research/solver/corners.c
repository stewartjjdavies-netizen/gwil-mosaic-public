// Would a table of exact corner distances speed the search up? Same search twice, with and without it, on fully mixed cubes.
// gcc -O3 -march=native corners.c -o corners && ./corners <depth> <first seed> <cubes>
#include "../../solver/exact.c"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
static uint8_t*far;static uint16_t(*pm)[18],om[2187][18];
static double now(void){struct timespec t;clock_gettime(CLOCK_MONOTONIC,&t);return t.tv_sec+t.tv_nsec/1e9;}
static int rankp(const int*p){int r=0;for(int i=0;i<8;i++){int c=0;for(int j=i+1;j<8;j++)c+=p[j]<p[i];r=r*(8-i)+c;}return r;}
static void unrankp(int r,int*p){int d[8],u=0;for(int i=7;i>=0;i--){d[i]=r%(8-i);r/=8-i;}for(int i=0;i<8;i++){int k=d[i];for(int j=0;j<8;j++)if(!(u>>j&1)&&!k--){p[i]=j;u|=1<<j;break;}}}
static int ranko(const int*o){int r=0;for(int i=0;i<7;i++)r=r*3+o[i];return r;}
static void unranko(int r,int*o){int s=0;for(int i=6;i>=0;i--){o[i]=r%3;s+=o[i];r/=3;}o[7]=(3-s%3)%3;}
static void*slurp(const char*f){FILE*h=fopen(f,"rb");if(!h){puts(f);exit(1);}fseek(h,0,2);long n=ftell(h);rewind(h);void*p=malloc(n);if(fread(p,1,n,h)!=(size_t)n)exit(1);fclose(h);return p;}
typedef struct{N n;int p,o;}M;static int use;static uint64_t opened,cutc,tried;
static int go2(const M*n,int left,int at,int last){if(!left){if(!done(at))return 0;return 1;}for(int f=0;f<6;f++){if(f==last||(last>=3&&f==last-3))continue;for(int q=0;q<3;q++){int m=3*f+q;M o;int h0,h1,h2;tried++;
 step(&n->n,&o.n,m,0);h0=H(&o.n,0);if(h0>=left)continue;step(&n->n,&o.n,m,1);h1=H(&o.n,1);if(h1>=left)continue;step(&n->n,&o.n,m,2);h2=H(&o.n,2);if(h2>=left)continue;if(h0==h1&&h1==h2&&h0&&h0+1>=left)continue;
 if(use){o.p=pm[n->p][m];o.o=om[n->o][m];if(far[o.p*2187u+o.o]>=left){cutc++;continue;}}
 opened++;sol[at]=m;if(go2(&o,left-1,at+1,f))return 1;}}return 0;}
int main(int c,char**v){int D=atoi(v[1]),seed=atoi(v[2]),K=atoi(v[3]);setup(slurp("dist.bin"),slurp("cls.bin"),slurp("small.bin"));begin();
 pm=malloc(40320*sizeof*pm);for(int r=0;r<40320;r++)for(int m=0;m<18;m++){unrankp(r,cp);memset(co,0,sizeof co);for(int k=0;k<=m%3;k++)quarter(m/3);pm[r][m]=rankp(cp);}
 for(int r=0;r<2187;r++)for(int m=0;m<18;m++){for(int i=0;i<8;i++)cp[i]=i;unranko(r,co);for(int k=0;k<=m%3;k++)quarter(m/3);om[r][m]=ranko(co);}
 double t=now();uint32_t T=40320u*2187;far=malloc(T);memset(far,99,T);far[0]=0;uint32_t seen=1;double sum=0;
 for(int d=0;seen<T;d++){uint32_t got=0;for(uint32_t i=0;i<T;i++)if(far[i]==d)for(int m=0;m<18;m++){uint32_t j=pm[i/2187][m]*2187u+om[i%2187][m];if(far[j]==99){far[j]=d+1;got++;}}if(!got){puts("stuck");return 1;}seen+=got;sum+=(double)got*(d+1);printf("corners needing %d: %u (%.1f%%)\n",d+1,got,100.0*got/T);}
 printf("average %.2f, built in %.0fs\n",sum/T,now()-t);
 double a=0,b=0;uint64_t oa=0,ob=0,cut=0;
 for(int k=0;k<K;k++){srand(seed+k);begin();M r={.p=0,.o=0};for(int i=0,l=-1;i<40;i++){int m;do m=rand()%18;while(m/3==l);l=m/3;twist(m);r.p=pm[r.p][m];r.o=om[r.o][m];}r.n=root;int hit[2],h=0;for(int x=0;x<3;x++){int y=H(&root,x);if(y>h)h=y;}
  double s[2],small=0;uint64_t op[2];for(use=0;use<2;use++){opened=cutc=0;if(!use){t=now();for(int d=1;d<=10;d++)go2(&r,d,0,9);small=now()-t;opened=0;}t=now();hit[use]=go2(&r,D,0,9);s[use]=now()-t;op[use]=opened;}
  if(hit[0]!=hit[1]){puts("DISAGREE");return 1;}a+=s[0];b+=s[1];oa+=op[0];ob+=op[1];cut+=cutc;
  printf("cube %d: corners alone need %d, our table says at least %d | lengths 1-10 ruled out in %.2f ms | length %d: %.2fs, with corners %.2fs, positions opened %.1f%% of before%s\n",seed+k,far[r.p*2187u+r.o],h,small*1e3,D,s[0],s[1],100.0*op[1]/op[0],hit[0]?" (solved)":"");}
 printf("TOTAL time %.2f -> %.2f, opened %.1f%%\n",a,b,100.0*ob/oa);}
