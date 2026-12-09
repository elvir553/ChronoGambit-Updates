import {botAction} from './d4c-engine.mjs';
self.onmessage=({data})=>{try{self.postMessage({id:data.id,action:botAction(data.state)});}catch{self.postMessage({id:data.id,action:null});}};
