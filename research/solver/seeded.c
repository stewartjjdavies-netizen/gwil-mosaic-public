#include <stdint.h>
#ifdef NATIVE
#define EX
static uint8_t*dist;static int32_t*cls;static uint16_t*sm0;
#else
#define EX __attribute__((visibility("default")))
extern uint8_t __heap_base;static uint8_t*dist;static int32_t*cls;static uint16_t*sm0;
#endif
static uint16_t *tm,*fm,*sm,*tc;static int hs[3];
EX void setup(uint8_t*a,int32_t*b,uint16_t*c){dist=a;cls=b;tm=c;fm=tm+2187*18;sm=fm+2048*18;tc=sm+495*18;int32_t*h=(int32_t*)(tc+2187*16);hs[0]=h[0];hs[1]=h[1];hs[2]=h[2];}
typedef struct{int t[3],f[3],s[3];}N;static int cp[8],co[8],ep[12],eo[12];
static const int8_t Cp[6][8]={{3,0,1,2,4,5,6,7},{4,1,2,0,7,5,6,3},{1,5,2,3,0,4,6,7},{0,1,2,3,5,6,7,4},{0,2,6,3,4,1,5,7},{0,1,3,7,4,5,2,6}},Co[6][8]={{0},{2,0,0,1,1,0,0,2},{1,2,0,0,2,1,0,0},{0},{0,1,2,0,0,2,1,0},{0,0,1,2,0,0,2,1}},Ep[6][12]={{3,0,1,2,4,5,6,7,8,9,10,11},{8,1,2,3,11,5,6,7,4,9,10,0},{0,9,2,3,4,8,6,7,1,5,10,11},{0,1,2,3,5,6,7,4,8,9,10,11},{0,1,10,3,4,5,9,7,8,2,6,11},{0,1,2,11,4,5,6,10,8,9,3,7}},Eo[6][12]={{0},{0},{0,1,0,0,0,1,0,0,1,1,0,0},{0},{0},{0,0,0,1,0,0,0,1,0,0,1,1}};
static void quarter(int f){int a[8],b[8],c[12],d[12];for(int i=0;i<8;i++){a[i]=cp[Cp[f][i]];b[i]=(co[Cp[f][i]]+Co[f][i])%3;}for(int i=0;i<12;i++){c[i]=ep[Ep[f][i]];d[i]=(eo[Ep[f][i]]+Eo[f][i])&1;}for(int i=0;i<8;i++){cp[i]=a[i];co[i]=b[i];}for(int i=0;i<12;i++){ep[i]=c[i];eo[i]=d[i];}}
static uint8_t rm[3][18];static N root;static int scr[64],sn;static int sol[32],sl;static double nodes;static int CUT=1;
static inline int H(const N*n,int a){int c=cls[n->s[a]*2048+n->f[a]];uint32_t i=(uint32_t)(c>>4)*2187u+tc[n->t[a]*16+(c&15)];return dist[i>>1]>>(4*(i&1))&15;}
static inline void step(const N*n,N*o,int m,int a){int k=rm[a][m];o->t[a]=tm[n->t[a]*18+k];o->f[a]=fm[n->f[a]*18+k];o->s[a]=sm[n->s[a]*18+k];}
static int done(int len){for(int i=0;i<8;i++){cp[i]=i;co[i]=0;}for(int i=0;i<12;i++){ep[i]=i;eo[i]=0;}for(int i=0;i<sn;i++)for(int k=0;k<=scr[i]%3;k++)quarter(scr[i]/3);for(int i=0;i<len;i++)for(int k=0;k<=sol[i]%3;k++)quarter(sol[i]/3);for(int i=0;i<8;i++)if(cp[i]!=i||co[i])return 0;for(int i=0;i<12;i++)if(ep[i]!=i||eo[i])return 0;return 1;}
static int go(const N*n,int left,int at,int last){if(!left)return done(at)?(sl=at,1):0;for(int f=0;f<6;f++){if(f==last||last>=3&&f==last-3)continue;for(int p=0;p<3;p++){int m=3*f+p;N o;nodes++;int a,h0,h1,h2;step(n,&o,m,0);h0=H(&o,0);if(h0>=left)continue;step(n,&o,m,1);h1=H(&o,1);if(h1>=left)continue;step(n,&o,m,2);h2=H(&o,2);if(h2>=left)continue;if(CUT&&h0==h1&&h1==h2&&h0&&h0+1>=left)continue;sol[at]=m;if(go(&o,left-1,at+1,f))return 1;}}return 0;}
EX void begin(void){for(int m=0;m<18;m++){int f=m/3;rm[0][m]=m;for(int a=1;a<3;a++){f=f>=3?3+(f-2)%3:(f+1)%3;rm[a][m]=3*f+m%3;}}sn=0;for(int a=0;a<3;a++){root.t[a]=hs[0];root.f[a]=hs[1];root.s[a]=hs[2];}}
EX void twist(int m){N o;for(int a=0;a<3;a++)step(&root,&o,m,a);root=o;scr[sn++]=m;}
EX int iter(int d){nodes=0;return go(&root,d,0,9);}EX double count(void){return nodes;}EX int move(int i){return sol[i];}
#ifdef NATIVE
#include <stdio.h>
#include <stdlib.h>
#include <time.h>
static void*rd(const char*p){FILE*f=fopen(p,"rb");fseek(f,0,2);long n=ftell(f);rewind(f);void*b=malloc(n);if(fread(b,1,n,f)!=n)exit(1);fclose(f);return b;}
static uint32_t sd;static int R(int k){sd=(uint32_t)((uint64_t)sd*48271%2147483647);return sd%k;}
static int mk(int seed,int k,int*o){sd=seed*7919+1;int l=-1;for(int i=0;i<k;i++){int f;do f=R(6);while(f==l||l>=3&&f+3==l);l=f;o[i]=3*f+R(3);}return k;}
static void set(int*a,int k,int inv){begin();for(int i=0;i<k;i++){int m=inv?a[k-1-i]:a[i];twist(inv?m/3*3+2-m%3:m);}}
int main(int c,char**v){setup(rd("dist.bin"),rd("cls.bin"),rd("small.bin"));int a[64];
 if(v[1][0]=='c'){int off=atoi(v[2]),n=0,bad=0;double w=0,wo=0;clock_t t=clock();while((clock()-t)/CLOCKS_PER_SEC<40){int k=6+n%8;mk(off+n,k,a);set(a,k,0);int r[2];for(CUT=1;CUT>=0;CUT--){int d=0;for(;;d++){int g=iter(d);*(CUT?&w:&wo)+=nodes;if(g)break;}r[CUT]=d;}if(r[0]!=r[1])bad++;n++;}printf("cut on/off: %d cubes of 6-13 twists, disagreements %d, cut saves %.0f%% of the work\n",n,bad,100*(1-w/wo));}
 else{int off=atoi(v[2]);clock_t t=clock();for(int n=0;(clock()-t)/CLOCKS_PER_SEC<60&&n<400;n++){mk(off+n,14,a);double q[2],b[2]={0,0};int len=0;for(int i=0;i<2;i++){set(a,14,i);double s=0;clock_t u=clock();int d=0;for(;;d++){int g=iter(d);s+=nodes;if(d==13)b[i]=(double)(clock()-u)/CLOCKS_PER_SEC;if(g)break;}q[i]=(double)(clock()-u)/CLOCKS_PER_SEC;len=d;}printf("%d %d %.3f %.3f %.3f %.3f\n",off+n,len,q[0],q[1],b[0],b[1]);}}}
#endif
