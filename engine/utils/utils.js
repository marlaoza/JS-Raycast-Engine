export  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export function dist(x1,y1,x2,y2){
    return Math.sqrt( (x2-x1) * (x2 - x1)  +  (y2-y1) * (y2-y1));
} 

export function radToDeg(rad){
    return rad * (180 / Math.PI);
}
export function degToRad(deg){
    return deg * (Math.PI / 180);
}
