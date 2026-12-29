// My own exact-solver table: distance to the <U,D,R2,L2,F2,B2> cosets, reduced by 16 symmetries.
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <omp.h>
typedef struct{int cp[8],co[8],ep[12],eo[12];}Q;
static Q B[6]={ // U R F D L B
{{3,0,1,2,4,5,6,7},{0},{3,0,1,2,4,5,6,7,8,9,10,11},{0}},
{{4,1,2,0,7,5,6,3},{2,0,0,1,1,0,0,2},{8,1,2,3,11,5,6,7,4,9,10,0},{0}},
{{1,5,2,3,0,4,6,7},{1,2,0,0,2,1,0,0},{0,9,2,3,4,8,6,7,1,5,10,11},{0,1,0,0,0,1,0,0,1,1,0,0}},
{{0,1,2,3,5,6,7,4},{0},{0,1,2,3,5,6,7,4,8,9,10,11},{0}},
{{0,2,6,3,4,1,5,7},{0,1,2,0,0,2,1,0},{0,1,10,3,4,5,9,7,8,2,6,11},{0}},
{{0,1,3,7,4,5,2,6},{0,0,1,2,0,0,2,1},{0,1,2,11,4,5,6,10,8,9,3,7},{0,0,0,1,0,0,0,1,0,0,1,1}}};
static Q M[18],ID;static Q mul(Q a,Q b){Q r;for(int i=0;i<8;i++){r.cp[i]=a.cp[b.cp[i]];r.co[i]=(a.co[b.cp[i]]+b.co[i])%3;}for(int i=0;i<12;i++){r.ep[i]=a.ep[b.ep[i]];r.eo[i]=(a.eo[b.ep[i]]+b.eo[i])%2;}return r;}
static int C(int n,int k){if(k>n||k<0)return 0;int r=1;for(int i=0;i<k;i++)r=r*(n-i)/(i+1);return r;}
static int tw(Q*q){int r=0;for(int i=0;i<7;i++)r=3*r+q->co[i];return r;}static int fl(Q*q){int r=0;for(int i=0;i<11;i++)r=2*r+q->eo[i];return r;}
static int sl(Q*q){int r=0,k=4;for(int i=11;i>=0;i--)if(q->ep[i]>=8){r+=C(i,k);k--;}return r;}
static uint16_t tm[2187][18],fm[2048][18],sm[495][18],tc[2187][16];static int solT,solF,solS;
static void table(uint16_t*t,int n,int(*f)(Q*)){ // breadth first over real cubes
 Q*q=malloc(n*sizeof(Q));char*s=calloc(n,1);int*o=malloc(n*4),h=0,e=0,c=f(&ID);q[c]=ID;s[c]=1;o[e++]=c;while(h<e){int x=o[h++];for(int m=0;m<18;m++){Q y=mul(q[x],M[m]);int z=f(&y);t[x*18+m]=z;if(!s[z]){s[z]=1;q[z]=y;o[e++]=z;}}}if(e!=n){printf("BAD %d of %d\n",e,n);exit(1);}free(q);free(s);free(o);}
int main(){for(int i=0;i<8;i++)ID.cp[i]=i;for(int i=0;i<12;i++)ID.ep[i]=i;for(int f=0;f<6;f++){M[3*f]=B[f];M[3*f+1]=mul(B[f],B[f]);M[3*f+2]=mul(M[3*f+1],B[f]);}
 solT=tw(&ID);solF=fl(&ID);solS=sl(&ID);table(&tm[0][0],2187,tw);table(&fm[0][0],2048,fl);table(&sm[0][0],495,sl);
 // faces U R F D L B as unit vectors; 16 symmetries keeping the up-down axis, found as signed axis maps
 static int V[6][3]={{0,1,0},{1,0,0},{0,0,1},{0,-1,0},{-1,0,0},{0,0,-1}};int smv[16][18],k=0;
 for(int sw=0;sw<2;sw++)for(int a=1;a>-2;a-=2)for(int b=1;b>-2;b-=2)for(int c=1;c>-2;c-=2){int det=a*b*c*(sw?-1:1);for(int f=0;f<6;f++){int v[3]={V[f][0],V[f][1],V[f][2]},w[3]={a*(sw?v[2]:v[0]),b*v[1],c*(sw?v[0]:v[2])};int g=0;for(int i=0;i<6;i++)if(V[i][0]==w[0]&&V[i][1]==w[1]&&V[i][2]==w[2])g=i;for(int p=0;p<3;p++)smv[k][3*f+p]=3*g+(det>0?p:2-p);}k++;}
 int N=2048*495;int*cj=malloc(16L*N*4);char*seen=calloc(N,1);int*o=malloc(N*4),h=0,e=0,s0=solS*2048+solF;
 #define MV(x,m) (sm[(x)>>11][m]*2048+fm[(x)&2047][m])
 seen[s0]=1;o[e++]=s0;for(int s=0;s<16;s++)cj[16L*s0+s]=s0;while(h<e){int x=o[h++];for(int m=0;m<18;m++){int y=MV(x,m);if(!seen[y]){seen[y]=1;o[e++]=y;for(int s=0;s<16;s++)cj[16L*y+s]=MV(cj[16L*x+s],smv[s][m]);}}}
 // the symmetry action must agree along every edge, not only the ones used to build it
 long bad=0;for(int x=0;x<N;x++)for(int m=0;m<18;m++)for(int s=0;s<16;s++)if(cj[16L*MV(x,m)+s]!=MV(cj[16L*x+s],smv[s][m]))bad++;
 {char q[2187]={0};int oo[2187],a=0,b=0;q[solT]=1;oo[b++]=solT;for(int s=0;s<16;s++)tc[solT][s]=solT;while(a<b){int x=oo[a++];for(int m=0;m<18;m++){int y=tm[x][m];if(!q[y]){q[y]=1;oo[b++]=y;for(int s=0;s<16;s++)tc[y][s]=tm[tc[x][s]][smv[s][m]];}}}for(int x=0;x<2187;x++)for(int m=0;m<18;m++)for(int s=0;s<16;s++)if(tc[tm[x][m]][s]!=tm[tc[x][s]][smv[s][m]])bad++;}
 int*cls=malloc(N*4),*rep=malloc(70000*4),nc=0;uint8_t*sy=malloc(N);uint16_t*stab=calloc(70000,2);memset(cls,-1,N*4);for(int x=0;x<N;x++)if(cls[x]<0){rep[nc]=x;for(int s=0;s<16;s++){int y=cj[16L*x+s];if(y==x)stab[nc]|=1<<s;}for(int s=0;s<16;s++){int y=cj[16L*x+s];if(cls[y]<0){cls[y]=nc;for(int u=0;u<16;u++)if(cj[16L*y+u]==x){sy[y]=u;break;}}}nc++;}
 printf("symmetry mismatches %ld, classes %d\n",bad,nc);long T=2187L*nc;uint8_t*d=malloc(T);memset(d,255,T);d[2187L*cls[s0]+tc[solT][sy[s0]]]=0;
 double t0=omp_get_wtime();for(int dep=0;dep<20;dep++){long nn=0,w=0;
  for(int c=0;c<nc;c++){int orb=16/__builtin_popcount(stab[c]);for(int t=0;t<2187;t++)if(d[2187L*c+t]==dep){nn++;w+=orb;for(int m=0;m<18;m++){int y=MV(rep[c],m);long cc=cls[y];int u=tc[tm[t][m]][sy[y]];if(d[2187*cc+u]==255){for(int s=0;s<16;s++)if(stab[cc]>>s&1)d[2187*cc+tc[u][s]]=dep+1;}}}}
  if(!nn)break;printf("distance %d: %ld\n",dep,w);}
 if(bad){printf("symmetry check failed\n");return 1;}for(long i=0;i<T;i++)if(d[i]>12){printf("unvisited entry\n");return 1;}
 printf("table %.0f MB at four bits, built in %.0f s on one core\n",T/2e6,omp_get_wtime()-t0);
 uint8_t*p=calloc(T/2+1,1);for(long i=0;i<T;i++)p[i>>1]|=d[i]<<(4*(i&1));FILE*f=fopen("dist.bin","wb");fwrite(p,1,T/2+1,f);fclose(f);
 int32_t*pk=malloc(N*4);for(int x=0;x<N;x++)pk[x]=cls[x]*16+sy[x];f=fopen("cls.bin","wb");fwrite(pk,4,N,f);fclose(f);
 f=fopen("small.bin","wb");fwrite(tm,2,2187*18,f);fwrite(fm,2,2048*18,f);fwrite(sm,2,495*18,f);fwrite(tc,2,2187*16,f);int hd[3]={solT,solF,solS};fwrite(hd,4,3,f);fclose(f);}
