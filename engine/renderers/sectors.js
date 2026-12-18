import { dist,radToDeg, degToRad } from "../utils/utils.js";


export function createSectorRenderer(canvas, dependencies) {
    var WIDTH = 640;
    var HEIGHT = 320;
    const fov =  200;

    const CTX = canvas.getContext("2d");
    canvas.width = WIDTH;
    canvas.height = HEIGHT;

    CTX.fillStyle = "red";

    //const {player, keys} = dependencies;

    var p = {
    x: 70,
    y: -110,
    z: 20,
    a: 0,
    l: 0
    }
    var k = {
        w:0,
        a:0,
        s:0,
        d:0,
        m:0,
        q:0,
        e:0,
        shift:0,
    }

    var sectors = []

    document.addEventListener('keydown', function(event) {
        if(k[event.key.toLowerCase()] != undefined){
            k[event.key.toLowerCase()] = 1;
        }
        
    });

    document.addEventListener('keyup', function(event) {    
        if(k[event.key.toLowerCase()] != undefined){
            k[event.key.toLowerCase()] = 0;
        }
    });

    function movePlayer(){
        if(k.q == 1 && k.m == 0){
            p.a -= 1; 
            if(p.a < 0) p.a += 360;
        };
        if(k.e == 1  && k.m == 0){
            p.a += 1; 
            if(p.a > 359) p.a -= 360;
        };
        var dx = Math.sin(degToRad(p.a))* (k.shift == 1? 2 : 1.2);
        var dy = Math.cos(degToRad(p.a))* (k.shift == 1? 2 : 1.2);
        if(k.w == 1  && k.m == 0){
            p.x += dx;
            p.y += dy;
        };
        if(k.s == 1  && k.m == 0){
            p.x -= dx;
            p.y -= dy;
        };

        if(k.d == 1){p.x += dy;p.y -= dx;}
        if(k.a == 1){p.x -= dy;p.y += dx;}

        if(k.m == 1){
            if(k.q == 1){p.l -= 1;};
            if(k.e == 1){p.l += 1;};
            if(k.w == 1){p.z -= 1;};
            if(k.s == 1){p.z += 1;};

        }
    }

    const imageData = CTX.createImageData(WIDTH, HEIGHT);
    const data = imageData.data; 

    function setPixel(x, y, color) {
        x = Math.round(x);
        y = Math.round(y);
        
        if (x < 0 || x >= WIDTH || y < 0 || y >= HEIGHT) return;

        const index = (y * WIDTH + x) * 4;
        data[index] = color[0];    
        data[index + 1] = color[1];
        data[index + 2] = color[2]; 
        data[index + 3] = color[3]; 
    }

    let textureData;
    const tileWidth = 64;
    const tileHeight = 64;
    const tilesPerRow = 2;

    let tiles = new Image();
    tiles.onload = function() {
        const tempCanvas = document.createElement('canvas');
        const tempCtx = tempCanvas.getContext('2d');
        tempCanvas.width = tiles.width;
        tempCanvas.height = tiles.height;
        tempCtx.drawImage(tiles, 0, 0);
        
        const textureImageData = tempCtx.getImageData(0, 0, tiles.width, tiles.height);
        textureData = textureImageData.data;
    };
    tiles.onerror = () => console.error("tiles image failed to load");
    tiles.crossOrigin = "anonymous";
    tiles.src = "data:image/png;base64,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";


    function getTexturePixel(x,y,t){
        if (!textureData) return [0, 0, 0, 0];
        x = Math.max(0, Math.min(Math.floor(x), tileWidth - 1));
        y = Math.max(0, Math.min(Math.floor(y), tileHeight - 1));
        
        var tileX = (t % tilesPerRow) * tileWidth;
        var tileY = Math.floor(t / tilesPerRow) * tileHeight;
        
        var fullX = tileX + x;
        var fullY = tileY + y;
        
        var pixel = (fullY * tiles.width + fullX) * 4;
        
        return [
            textureData[pixel],     // R
            textureData[pixel + 1], // G
            textureData[pixel + 2],  // B
            textureData[pixel + 3]  // A
        ];
    }

    function clipBehindPlayer(x1,y1,z1, x2,y2,z2){
        var da = y1;
        var db = y2;
        var d=da-db;
        if(d == 0) d = 1;
        var s = da / (da - db);
        x1 = Math.round(x1 + s * (x2 - (x1)));
        y1 = Math.round(y1 + s * (y2 - (y1))); if(y1 == 0) {y1 = 1};
        z1 = Math.round(z1 + s * (z2 - (z1)));

        return [x1,y1,z1];
    }

    function drawWall(x1,x2,b1,b2,t1,t2,w,s,frontBack){


        var ht = 0;
        var ht_step = tileWidth * w.u / (x2 - x1);

        var dyb = b2-b1;
        var dyt = t2-t1;
        var dx = x2 - x1; if(dx == 0) {dx = 1;}
        var xs = x1;

        if(x1 < 0) { ht-=ht_step*x1; x1 = 0;}
        if(x2 < 0) { x2 = 0;}
        if(x1 > WIDTH){x1=WIDTH}
        if(x2 > WIDTH){x2=WIDTH}

        x1 = Math.round(x1);
        x2 = Math.round(x2);
        for (var x = x1; x < x2; x++) {
            var y1 = Math.round(dyb* (x-xs+0.5) / dx+b1);
            var y2 = Math.round(dyt* (x-xs+0.5) / dx+t1);

            var vt = 0;
            var vt_step = (tileHeight * w.v / (y2 - y1));

            if(y1 < 0) {vt-=vt_step*y1; y1 = 0;}
            if(y2 < 0) { y2 = 0;}
            if(y1 > HEIGHT){y1=HEIGHT}
            if(y2 > HEIGHT){y2=HEIGHT}

            if(frontBack == 0){
                if(s.surface == 1){s.surf[x] = y1;}
                if(s.surface == 2){s.surf[x] = y2;}
                for (var y = y1; y <y2; y++) {

                    var texX = Math.round(ht % tileWidth);
                    var texY = Math.round(vt % tileHeight);

                    var pixel = getTexturePixel(texX, texY, w.wt);
                    
                    var r = pixel[0];     if(r<0) { r = 0 };
                    var g = pixel[1] ; if(g<0) { g = 0 };
                    var b = pixel[2]; if(b<0) { b = 0 };
                    var a = pixel[3] - w.shade*2; if(a<0) { a = 0 };
                    
                    setPixel(x, y, [r, g, b, a]);
                    
                    vt += vt_step
                }
                ht += ht_step
            }

            if(frontBack == 1){
                
                var x0 = WIDTH / 2;
                var y0 = HEIGHT / 2;
                var x2T = x-x0;
                var wo;
                var tile = s.ss*tileWidth;

                if(s.surface==1){ 
                    y2=s.surf[x]; wo=s.z1;
                }
                if(s.surface==2){ 
                    y1=s.surf[x]; wo=s.z2;
                }

                var lookUpDown = -p.l*6.2;          if(lookUpDown > HEIGHT){lookUpDown = HEIGHT};
                var moveUpDown = (p.z-wo)/y0;    if(moveUpDown == 0){moveUpDown = 0.001}
                        
                var ys=Math.floor(y1-y0); var ye=Math.floor(y2-y0);

                for (let y = ys; y < ye; y++) {
                    let z  = y + lookUpDown; if(z == 0){z = 0.001};
                    let fx = x2T /z*moveUpDown*tile;
                    let fy = fov/z*moveUpDown*tile;
                    let rx = fx*Math.sin(degToRad(p.a)) - fy * Math.cos(degToRad(p.a)) + (p.y/160.0*tile);
                    let ry = fx*Math.cos(degToRad(p.a)) + fy * Math.sin(degToRad(p.a)) - (p.x/160.0*tile);
                    if(rx < 0) rx = -rx + 1;
                    if(ry < 0) ry = -ry + 1;

                    var texX = Math.round(rx % tileWidth);
                    var texY = Math.round(ry % tileHeight);

                    var pixel = getTexturePixel(texX, texY, s.st);

                    var r = pixel[0];     if(r<0) { r = 0 };
                    var g = pixel[1] ; if(g<0) { g = 0 };
                    var b = pixel[2]; if(b<0) { b = 0 };
                    
                    setPixel(x2T+x0,y+y0,[r, g, b, 255]);                
                    
                    
                }
            }
                    
                    
        }

    }

    function drawMap(){
    
        var wx = [0,0,0,0]; var wy = [0,0,0,0]; var wz = [0,0,0,0];

        for (let s = 0; s < sectors.length - 1; s++) {
            for (let w = 0; w < sectors.length - s - 1; w++) {
                if(sectors[w].d < sectors[w+1].d){
                    var aux = sectors[w];
                    sectors[w] = sectors[w+1];
                    sectors[w+1] = aux;
                }
            }
            
        }

        sectors.forEach(sector => {
            var cycles = 1;
            sector.d = 0;
            if(p.z < sector.z1) {sector.surface = 1; cycles = 2;     for(let x=0; x<WIDTH; x++){sector.surf[x] = HEIGHT}}
            else if(p.z > sector.z2) {sector.surface = 2; cycles = 2;for(let x=0; x<WIDTH; x++){sector.surf[x] = 0}}
            else{sector.surface = 0; cycles = 1;}

            for (let frontBack = 0; frontBack < cycles; frontBack++) {
                
                sector.walls.forEach(wall => {
                    var cs = Math.cos(degToRad(p.a)); var sn = Math.sin(degToRad(p.a));

                    var x1 = wall.x1 - p.x;
                    var y1 = wall.y1 - p.y;

                    var x2 = wall.x2 - p.x;
                    var y2 = wall.y2 - p.y;

                    if(frontBack == 1){
                        var swp = x1; 
                        x1 = x2;
                        x2 = swp;

                        swp = y1;
                        y1 = y2;
                        y2 = swp;
                    }

                    wx[0] = (x1*cs) - (y1*sn);
                    wx[1] = (x2*cs) - (y2*sn);
                    wx[2] = wx[0];
                    wx[3] = wx[1];

                    wy[0] = (y1*cs) + (x1*sn);
                    wy[1] = (y2*cs) + (x2*sn);
                    wy[2] = wy[0];
                    wy[3] = wy[1];

                    sector.d += dist(0, 0, (wx[0] + wx[1])/2, (wy[0] + wy[1])/2);

                    wz[0] = sector.z1 - p.z+((p.l * wy[0]) / 32.0);
                    wz[1] = sector.z1 - p.z+((p.l * wy[1]) / 32.0);
                    wz[2] = sector.z2 - p.z+((p.l * wy[0]) / 32.0);
                    wz[3] = sector.z2 - p.z+((p.l * wy[1]) / 32.0);

                    if(wy[0] < 1 && wy[1] < 1) return;
    
                    if(wy[0] < 1){
                        var fclip = clipBehindPlayer(wx[0], wy[0], wz[0], wx[1], wy[1], wz[1]);
                        wx[0] = fclip[0];
                        wy[0] = fclip[1];
                        wz[0] = fclip[2];

                        var sclip = clipBehindPlayer(wx[2], wy[2], wz[2], wx[3], wy[3], wz[3]);
                        wx[2] = sclip[0];
                        wy[2] = sclip[1];
                        wz[2] = sclip[2];
                    }

                    if(wy[1] < 1){
                        var fclip = clipBehindPlayer(wx[1], wy[1], wz[1], wx[0], wy[0], wz[0]);
                        wx[1] = fclip[0];
                        wy[1] = fclip[1];
                        wz[1] = fclip[2];

                        var sclip = clipBehindPlayer(wx[3], wy[3], wz[3], wx[2], wy[2], wz[2]);
                        wx[3] = sclip[0];
                        wy[3] = sclip[1];
                        wz[3] = sclip[2];
                    }

                    wx[0] = wx[0] * fov/wy[0] + (WIDTH/2);
                    wy[0] = wz[0] * fov/wy[0] + (HEIGHT/2);
                    
                    wx[1] = wx[1] * fov/wy[1] + (WIDTH/2);
                    wy[1] = wz[1] * fov/wy[1] + (HEIGHT/2);

                    wx[2] = wx[2] * fov/wy[2] + (WIDTH/2);
                    wy[2] = wz[2] * fov/wy[2] + (HEIGHT/2);
                    
                    wx[3] = wx[3] * fov/wy[3] + (WIDTH/2);
                    wy[3] = wz[3] * fov/wy[3] + (HEIGHT/2);

                    drawWall(wx[0], wx[1], wy[0], wy[1], wy[2], wy[3], wall, sector, frontBack);
                })
            }
            sector.d /= (sector.walls.length);
        });
        

    }

    function loadMapData(mapData){
        var i = 0;
    
        var numSect = mapData[i++];
        for (let s = 0; s < numSect; s++) {
            let z1T = mapData[i++];
            let z2T = mapData[i++];
            sectors[s] = {
                z1 : z1T - z2T,
                z2 : z1T,
                d: 0,
                c1: 0,
                c2: 0,
                st: mapData[i++],
                ss: mapData[i++],
                surf: new Array(WIDTH).fill(0),
                surface:0,
                walls: []

            }
            var numWalls = mapData[i++]
            for(let w = 0; w < numWalls; w++){
                sectors[s].walls.push({
                    x1: mapData[i++],
                    y1: mapData[i++],
                    x2: mapData[i++],
                    y2: mapData[i++],
                    c: 0,
                    wt:mapData[i++],
                    u:mapData[i++],
                    v:mapData[i++],
                    shade:mapData[i++]

                })
            }
        }

        p.x = mapData[i++];
        p.y = mapData[i++];
        p.z = mapData[i++];
        p.a = mapData[i++];
        p.l = mapData[i++];

        console.log(sectors);
        console.log(p);
        

        // var v1 = 0;
        // var v2 = 0;
        // for (let s = 0; s < numSect; s++) {
        //     sectors[s] = {
        //         ws : loadSectors[v1+0],
        //         we : loadSectors[v1+1],
        //         z1 : loadSectors[v1+2],
        //         z2 : loadSectors[v1+3] - loadSectors[v1+2],
        //         d: 0,
        //         c1: loadSectors[v1+4],
        //         c2: loadSectors[v1+5],
        //         st: 0,
        //         ss: 0,
        //         surf: new Array(WIDTH).fill(0),
        //         surface:0,
        //         walls: []

        //     }
        //     v1 += 6;
        //     for (let w = sectors[s].ws; w < sectors[s].we; w++) {
        //         sectors[s].walls.push({
        //             x1: loadWalls[v2+0],
        //             y1: loadWalls[v2+1],
        //             x2: loadWalls[v2+2],
        //             y2: loadWalls[v2+3],
        //             c: loadWalls[v2+4],
        //             wt:0,
        //             u:0,
        //             v:0,
        //             shade:0

        //         })
        //         v2+=5;
                
        //     }
            
        // }
    }

    function update(deltaTime){
    movePlayer(); 
    }

    function render(interpolate){
        if (!textureData) return;
        data.fill(0); 
        drawMap();
        CTX.putImageData(imageData, 0, 0);
    }

    return{
        loadMapData,
        update,
        render
    }
}