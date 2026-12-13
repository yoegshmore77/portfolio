//import {XR8Promise} from '@8thwall/engine-binary'
//import {XR8Promise} from './@8thwall/engine/dist/xr.js'

//video
import outsideTarget_video from './image-targets/weddingCard-target.json' with { type: 'json' }

/*XR8Promise.then((XR8) => {
  console.log('8th Wall XR8 loaded:', XR8)

  XR8.XrController.configure({
    imageTargetData: [
     outsideTarget_video,
    ],
  })

  console.log('Image target configured:', outsideTarget_video)
  //alert('hi');
})*/

const onxrloaded = () => {
  // Put all your XR8 code inside this function
  const { XR8 } = window;

  XR8.addCameraPipelineModules([
    //XR8.GlTextureRenderer.pipelineModule(), // Draws the camera feed
    // Add your other pipeline modules (Threejs, XrController, etc.) here
  ]);

  // Start the camera feed on your <canvas id="camerafeed">
  //XR8.run({ canvas: document.getElementById('camerafeed') });

    XR8.XrController.configure({
    imageTargetData: [
     outsideTarget_video,
    ],
  })

  console.log('-------------> Image target configured:', outsideTarget_video)
  //alert('hi');
};

// If XR8 is already loaded, run immediately; otherwise wait for 'xrloaded'
if (window.XR8) {
  onxrloaded();
} else {
  window.addEventListener('xrloaded', onxrloaded);
}

