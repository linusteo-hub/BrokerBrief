import {Config} from '@remotion/cli/config';

// JPEG intermediate frames render faster than PNG; H.264 output needs yuv420p
// so that phones and LinkedIn's player decode it.
Config.setVideoImageFormat('jpeg');
Config.setPixelFormat('yuv420p');
Config.setCodec('h264');
