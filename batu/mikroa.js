'use strict';
// Capture mono PCM at the device rate. Average samples into 40 ms, 16 kHz packets.
class HBMikroa extends AudioWorkletProcessor{
 constructor(){super();this.phase=0;this.sum=0;this.n=0;this.pos=0;this.packet=new Int16Array(640)}
 process(inputs){
  const block=inputs[0]?.[0];if(!block)return true;
  for(const sample of block){
   this.sum+=sample;this.n++;this.phase+=16000;
   if(this.phase<sampleRate)continue;
   this.phase-=sampleRate;
   this.packet[this.pos++]=Math.round(32767*Math.max(-1,Math.min(1,this.sum/this.n)));
   this.sum=this.n=0;
   if(this.pos===this.packet.length){
    this.port.postMessage(this.packet.buffer,[this.packet.buffer]);
    this.pos=0;this.packet=new Int16Array(640);
   }
  }
  return true;
 }
}
registerProcessor('hb-mikroa',HBMikroa);
