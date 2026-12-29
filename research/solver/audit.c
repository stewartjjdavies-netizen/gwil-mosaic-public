#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <omp.h>
static void*rd(const char*p,long*n){FILE*f=fopen(p,"rb");fseek(f,0,2);*n=ftell(f);rewind(f);void*b=malloc(*n);if(fread(b,1,*n,f)!=*n)exit(1);fclose(f);return b;}
int main(){long n;uint8_t*d=rd("dist.bin",&n);int32_t*cl=rd("cls.bin",&n);uint16_t*tm=rd("small.bin",&n),*fm=tm+2187*18,*sm=fm+2048*18,*tc=sm+495*18;int32_t*h=(int32_t*)(tc+2187*16);int N=2048*495;
#define G(x,t) ({long i=(long)(cl[x]>>4)*2187+tc[(t)*16+(cl[x]&15)];d[i>>1]>>(4*(i&1))&15;})
 long jump=0,stuck=0,unv=0,zero=0;
 // every raw flip-slice, every twist, every move: 2.2 billion states
 #pragma omp parallel for reduction(+:jump,stuck,unv,zero) schedule(dynamic,512)
 for(int x=0;x<N;x++){for(int t=0;t<2187;t++){int v=G(x,t),low=0;if(v>12)unv++;if(!v)zero++;for(int m=0;m<18;m++){int y=sm[(x>>11)*18+m]*2048+fm[(x&2047)*18+m],u=tm[t*18+m],w=G(y,u);if(w-v>1||v-w>1)jump++;if(w<v)low=1;}if(v&&!low)stuck++;}}
 printf("goal is %d; every one of 2187 twists x %d edge states: jumps %ld, stuck %ld, unvisited %ld\n",G(h[2]*2048+h[1],h[0]),N,jump,stuck,unv);}
