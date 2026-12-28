#include <stdint.h>
// Exact cube search for solver/worker.js. Built by solver/build.sh. How it works: research/solver/README.md.
#define EX __attribute__((visibility("default")))
static uint8_t*dist;static int32_t*cls;
static uint16_t *tm,*fm,*sm,*tc;static int hs[3];
EX void setup(uint8_t*a,int32_t*b,uint16_t*c){dist=a;cls=b;tm=c;fm=tm+2187*18;sm=fm+2048*18;tc=sm+495*18;int32_t*h=(int32_t*)(tc+2187*16);hs[0]=h[0];hs[1]=h[1];hs[2]=h[2];}
typedef struct{int t[3],f[3],s[3];}N;static int cp[8],co[8],ep[12],eo[12];
static const int8_t Cp[6][8]={{3,0,1,2,4,5,6,7},{4,1,2,0,7,5,6,3},{1,5,2,3,0,4,6,7},{0,1,2,3,5,6,7,4},{0,2,6,3,4,1,5,7},{0,1,3,7,4,5,2,6}},Co[6][8]={{0},{2,0,0,1,1,0,0,2},{1,2,0,0,2,1,0,0},{0},{0,1,2,0,0,2,1,0},{0,0,1,2,0,0,2,1}},Ep[6][12]={{3,0,1,2,4,5,6,7,8,9,10,11},{8,1,2,3,11,5,6,7,4,9,10,0},{0,9,2,3,4,8,6,7,1,5,10,11},{0,1,2,3,5,6,7,4,8,9,10,11},{0,1,10,3,4,5,9,7,8,2,6,11},{0,1,2,11,4,5,6,10,8,9,3,7}},Eo[6][12]={{0},{0},{0,1,0,0,0,1,0,0,1,1,0,0},{0},{0},{0,0,0,1,0,0,0,1,0,0,1,1}};
static void quarter(int f){int a[8],b[8],c[12],d[12];for(int i=0;i<8;i++){a[i]=cp[Cp[f][i]];b[i]=(co[Cp[f][i]]+Co[f][i])%3;}for(int i=0;i<12;i++){c[i]=ep[Ep[f][i]];d[i]=(eo[Ep[f][i]]+Eo[f][i])&1;}for(int i=0;i<8;i++){cp[i]=a[i];co[i]=b[i];}for(int i=0;i<12;i++){ep[i]=c[i];eo[i]=d[i];}}
static uint8_t rm[3][18];static N root;static int scr[64],sn;static int sol[32],sl;
// Collecting mode keeps every route of the length being searched, up to the limit, instead of stopping at the first.
#define KEEP 1024
#define LONG 20
static uint8_t kept[KEEP*LONG];static int found,collect,faces=63;static uint32_t nodes;
static inline int H(const N*n,int a){int c=cls[n->s[a]*2048+n->f[a]];uint32_t i=(uint32_t)(c>>4)*2187u+tc[n->t[a]*16+(c&15)];return dist[i>>1]>>(4*(i&1))&15;}
static inline void step(const N*n,N*o,int m,int a){int k=rm[a][m];o->t[a]=tm[n->t[a]*18+k];o->f[a]=fm[n->f[a]*18+k];o->s[a]=sm[n->s[a]*18+k];}
static int done(int len){for(int i=0;i<8;i++){cp[i]=i;co[i]=0;}for(int i=0;i<12;i++){ep[i]=i;eo[i]=0;}for(int i=0;i<sn;i++)for(int k=0;k<=scr[i]%3;k++)quarter(scr[i]/3);for(int i=0;i<len;i++)for(int k=0;k<=sol[i]%3;k++)quarter(sol[i]/3);for(int i=0;i<8;i++)if(cp[i]!=i||co[i])return 0;for(int i=0;i<12;i++)if(ep[i]!=i||eo[i])return 0;return 1;}
static int go(const N*n,int left,int at,int last){if(!left){if(!done(at))return 0;sl=at;if(!collect)return 1;for(int i=0;i<at;i++)kept[found*LONG+i]=sol[i];return ++found==KEEP;}for(int f=0;f<6;f++){if(!(faces>>f&1)||f==last||last>=3&&f==last-3)continue;for(int p=0;p<3;p++){int m=3*f+p;N o;nodes++;int a,h0,h1,h2;step(n,&o,m,0);h0=H(&o,0);if(h0>=left)continue;step(n,&o,m,1);h1=H(&o,1);if(h1>=left)continue;step(n,&o,m,2);h2=H(&o,2);if(h2>=left)continue;if(h0==h1&&h1==h2&&h0&&h0+1>=left)continue;sol[at]=m;if(go(&o,left-1,at+1,f))return 1;}}return 0;}
EX void begin(void){for(int m=0;m<18;m++){int f=m/3;rm[0][m]=m;for(int a=1;a<3;a++){f=f>=3?3+(f-2)%3:(f+1)%3;rm[a][m]=3*f+m%3;}}sn=0;for(int a=0;a<3;a++){root.t[a]=hs[0];root.f[a]=hs[1];root.s[a]=hs[2];}}
EX void twist(int m){N o;for(int a=0;a<3;a++)step(&root,&o,m,a);root=o;scr[sn++]=m;}

// Search in small pieces so the page can cancel: piece u of 324 fixes the first two turns.
EX void options(int f,int all){faces=f;collect=all;found=0;}
EX int whole(int d){nodes=0;return go(&root,d,0,9);}EX uint32_t work(void){return nodes;}
EX int piece(int d,int u){int m[2]={u/18,u%18},f=m[0]/3,g=m[1]/3;if(!(faces>>f&1)||!(faces>>g&1)||g==f||(f>=3&&g==f-3))return 0;N a=root,b;for(int i=0;i<2;i++){int top=0,low=15;for(int x=0;x<3;x++)step(&a,&b,m[i],x);a=b;for(int x=0;x<3;x++){int h=H(&a,x);if(h>top)top=h;if(h<low)low=h;}int left=d-1-i;if(top>left||(top&&top==low&&top+1>left))return 0;sol[i]=m[i];}return go(&a,d-2,2,g);}
EX int count(void){return found;}EX uint8_t*routes(void){return kept;}EX int move(int i){return sol[i];}
