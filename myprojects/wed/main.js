//import {XR8Promise} from '@8thwall/engine-binary'
//import {XR8Promise} from '/portfolio/myprojects/wed/@8thwall/engine'

//video
import outsideTarget_video from '/portfolio/myprojects/wed/image-targets/weddingCard-target.json' with { type: 'json' }

XR8Promise.then((XR8) => {
  console.log('8th Wall XR8 loaded:', XR8)

  XR8.XrController.configure({
    imageTargetData: [
     outsideTarget_video,
    ],
  })

  console.log('Image target configured:', outsideTarget_video)
  //alert('hi');
})
