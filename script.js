//#region v setup
function setup() {
  //v canvas
  createCanvas(windowWidth, windowHeight);
  noLoop();
}
//#endregion

//#region v globale konfiguration und textur-pools
const faceSeed = Math.floor(Math.random() * 4294967296);

let textureImages = [];
let bgTextureImages = [];

let elementTextureFiles = [
  "texturen/optimiert/Texturelabs_Paper_375L.jpg",
  "texturen/optimiert/Texturelabs_Paper_250L.jpg",
  "texturen/optimiert/Texturelabs_Film_183L.jpg",
  "texturen/optimiert/Texturelabs_Grunge_224L.jpg",
  "texturen/optimiert/Texturelabs_Fabric_171L.jpg",
  "texturen/optimiert/Texturelabs_Fabric_156L.jpg",
  "texturen/optimiert/Texturelabs_InkPaint_332L.jpg"
];

let bgTextureFiles = [
  "texturen/optimiert/Texturelabs_InkPaint_394L.jpg",
  "texturen/optimiert/Texturelabs_Grunge_335L.jpg",
  "texturen/optimiert/Texturelabs_Concrete_206L.jpg",
  "texturen/optimiert/Texturelabs_Grunge_261L.jpg",
  "texturen/optimiert/Texturelabs_Paper_336L.jpg"
];
//#endregion

//#region v preload assets
function preload() {
  //v texturen laden
  for (let i = 0; i < elementTextureFiles.length; i++) {
    loadImage(
      elementTextureFiles[i],
      (img) => {
        if (img && img.width > 1 && img.height > 1) {
          textureImages[i] = img;
        }
      },
      () => console.error(`Textur konnte nicht geladen werden: ${elementTextureFiles[i]}`)
    );
  }

  for (let i = 0; i < bgTextureFiles.length; i++) {
    loadImage(
      bgTextureFiles[i],
      (img) => {
        if (img && img.width > 1 && img.height > 1) {
          bgTextureImages[i] = img;
        }
      },
      () => console.error(`Textur konnte nicht geladen werden: ${bgTextureFiles[i]}`)
    );
  }
}
//#endregion

function draw() {
  randomSeed(faceSeed);
  //#region v draw frame
  //#region v variablen und parameter je frame
  //////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////VARIABLES//////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////

  ////////////////////////////////////////////////////////////////////////////standart

  let w = width;
  let h = height;

  ////////////////////////////////////////// v COLORS

  // //immer schwarz
  // let cPupil = color("black");
  // let cMouth = color("black");

  //  //immer weiß
  // let cEye = color("white");

  // //hautfarbe random
  // let cSkin = color("darkgray");
  // let cNose = color("lightgrey");
  // let cSpikes = color("red");

  // //hautfarbe minimal abgehoben
  // let cNeck = color(190);
  // let cInEar = color("white");

  // //random farbe, jeweils ein wenig abgehoben, geringere Deckkraft
  // let cUnderEye = color("green");
  // let cUnderEye2 = color("yellow");
  // let cUnderEye3 = color("blue");

  // //random farbe
  // let cLip = color("darkred");

  // //random farbe
  // let cEyebrow = color("brown");

  // //random farbe geringere Deckkraft
  // let cBlush = color(255, 0, 0, 20);

  // //random farbe
  // let cHat = color("orange");
  // let cShirt = color("red");


  // basecolor
  let baseR = random(180, 255);
  let baseG = random(180, 255);
  let baseB = random(180, 255);

  // skins
  let cSkin = color(baseR, baseG, baseB);
  const skinLuma = baseR * 0.2126 + baseG * 0.7152 + baseB * 0.0722;
  let cNose =
    skinLuma > 210
      ? color(baseR * 0.78, baseG * 0.78, baseB * 0.78)
      : color(min(255, baseR * 1.08), min(255, baseG * 1.08), min(255, baseB * 1.08));
  let cNoseShadow = lerpColor(cNose, color(0), 0.35);
  let cSpikes = color(baseR * 0.9, baseG * 0.9, baseB);

  let cNeck = color(baseR * 0.92, baseG * 0.92, baseB * 0.92);
  let cInEar = color(255);

  // transparent details
  let cUnderEye = color(baseR * 0.8, baseG * 0.8, baseB * 0.8, 150);
  let cUnderEye2 = color(baseR * 0.85, baseG * 0.85, baseB * 0.85, 150);
  let cUnderEye3 = color(baseR * 0.9, baseG * 0.9, baseB * 0.9, 150);

  let cBlush = color(random(255), random(150, 200), random(150, 200), 60);

  //random
  let cLip = color(random(180, 255), random(120, 180), random(120, 180));
  let cEyebrow = color(random(180, 255), random(120, 180), random(120, 180));

  let cHat = color(random(100, 180), random(100, 180), random(255));
  let cShirt = color(random(100, 180), random(100, 180), random(255));

  let cFreckle = color(baseR * 0.55, baseG * 0.4, baseB * 0.3, 190);

  // blacks
  let cPupil = color(0);
  let cMouth = color(0);
  let cEye = color(255);

  let frameColorOptions = [
    color(baseR * 0.28, baseG * 0.28, baseB * 0.28),
    color(baseR * 0.52, baseG * 0.52, baseB * 0.62),
    color((baseR + baseG) * 0.22, baseG * 0.35, baseB * 0.18)
  ];

  let cBackground = color(255 - baseR * 0.8, 255 - baseG * 0.8, 255 - baseB * 0.8);

  ////////////////////////////////////////////// v HEAD
  let headW = random(w / 4, w / 2);
  let headH = random(h / 3, h);

  ///////////////////////////////////////////////////v EYES
  let eye1W = random(headW / 10, headW / 4);
  let eye1H = random(headW / 10, headW / 4);

  let eye2W = random(headW / 10, headW / 4);
  let eye2H = random(headW / 10, headW / 4);

  const eyePadding = headW * 0.05;
  const minEyeClearance = random(headW * 0.02, headW * 0.09);
  const minCenterGap = (eye1W + eye2W) / 2 + minEyeClearance;
  const maxCenterGap = max(minCenterGap, headW - eyePadding * 2 - (eye1W + eye2W) / 2);
  const centerGap = random(minCenterGap, maxCenterGap);
  const eyesCenterX = w / 2 + random(-headW * 0.08, headW * 0.08);

  let eye1X = eyesCenterX - centerGap / 2;
  let eye2X = eyesCenterX + centerGap / 2;
  let eye1Y = h / 2 - headH / 4;
  let eye2Y = eye1Y;

  const leftLimit = w / 2 - headW / 2 + eyePadding + eye1W / 2;
  const rightLimit = w / 2 + headW / 2 - eyePadding - eye2W / 2;
  const shiftMin = leftLimit - eye1X;
  const shiftMax = rightLimit - eye2X;
  const eyesShift = constrain(0, shiftMin, shiftMax);

  eye1X += eyesShift;
  eye2X += eyesShift;

  const minEyeW = min(eye1W, eye2W);
  const minEyeH = min(eye1H, eye2H);
  const sharedPupilW = random(minEyeW * 0.2, minEyeW * 0.8);
  const sharedPupilH = random(minEyeH * 0.2, minEyeH * 0.8);

  //v left pupil
  let pupil1X = eye1X;
  let pupil1Y = eye1Y;

  let pupil1W = sharedPupilW;
  let pupil1H = sharedPupilH;

  //v right pupil
  let pupil2X = eye2X;
  let pupil2Y = eye2Y;

  let pupil2W = sharedPupilW;
  let pupil2H = sharedPupilH;

  let hasStarPupils = random() < 0.1;
  let pupilStarPoints = floor(random(5, 8));
  let pupilStarInnerRatio = random(0.35, 0.55);
  let pupilStarRotation = random(TWO_PI);

  let hasEyeHighlights = random() < 0.18;
  let eyeHighlightShape = random(["circle", "star"]);
  let eyeHighlightScale = random(0.16, 0.36);

  let hasSeptumPiercing = random() < 0.12;

  /////////////////////////////////////////////////////////////v NOSE
  //v nosebumb

  let nose1X = (eye1X + eye2X) / 2;
  let nose1Y = random(eye1Y + w * 0.05, h / 2);

  let nose1W = random(headW / 10, headW / 3);
  let nose1H = random(headH / 20, headH / 10);

  let noseR = random(0, 20);

  //v noseleg
  let bridge = nose1Y - eye1Y + eye2W / 2;

  let nose2W = nose1W * 0.3;
  let nose2H = bridge;

  let nose2X = nose1X - nose2W / 2;
  let nose2Y = nose1Y - bridge;

  //////////////////////////////////////////////////////////////v EYEBROW
  //v left eyebrow
  let brow1X1 = eye1X + random(eye1W / 2, eye1W / 3);
  let brow1Y1 = eye1Y - random(eye1H / 4, eye1H / 2);

  let brow1X2 = brow1X1 - random(eye1W, eye1W * 2);
  let brow1Y2 = brow1Y1 - random(eye1H * -0.1, eye1H * 0.1);

  //v right eyebrow
  let brow2X1 = eye2X - random(eye2W / 2, eye2W / 3);
  let brow2Y1 = eye2Y - random(eye2H / 4, eye2H / 2);

  let brow2X2 = brow2X1 + random(eye2W, eye2W * 2);
  let brow2Y2 = brow2Y1 + random(eye2H * -0.1, eye2H * 0.1);

  //////////////////////////////////////////////////////////v MOUTH

  let MouthShapes = ["normal", "fun", "o", "smile", "sad", "zigzag", "teeth"];

  //v normal

  let lipvol = 0;

  let normX1 = random(eye1X, eye1X * 1.1);
  let normY1 = h / 2 + random(headH * 0.1, headH / 3);

  let normX2 = random(eye2X * 0.9, eye2X);
  let normY2 = h / 2 + random(headH * 0.1, headH / 3);

  // v o

  let mouthOX = nose1X;
  let mouthOY = nose1Y + random((headH / 2) * 0.2, (headH / 2) * 0.8);

  let mouthOW = random(headW / 5, headW / 2);
  let mouthOH = random(headH / 3, mouthOW);

  // v Fun

  let funX = nose1X;
  let funY = mouthOY * 0.9;

  let funW = mouthOW * 1.3;
  let funH = mouthOH;

  let funStart = 45;
  let funStop = 90;

  // v smile
  let smileX = nose1X;
  let smileY = mouthOY;
  let smileW = random(headW * 0.18, headW * 0.45);
  let smileH = random(headH * 0.07, headH * 0.22);

  // v sad
  let sadX = nose1X;
  let sadY = mouthOY + random(headH * 0.03, headH * 0.08);
  let sadW = smileW * random(0.9, 1.2);
  let sadH = smileH * random(0.9, 1.2);

  // v zigzag
  let zigX1 = random(eye1X, eye1X + headW * 0.1);
  let zigX2 = random(eye2X - headW * 0.1, eye2X);
  let zigY = h / 2 + random(headH * 0.12, headH * 0.28);
  let zigAmp = random(headH * 0.008, headH * 0.03);

  // v teeth
  let teethX = nose1X;
  let teethY = mouthOY;
  let teethW = random(headW * 0.16, headW * 0.38);
  let teethH = random(headH * 0.06, headH * 0.16);

  //////////////////////////////////////////////////////////v NECK

  //v Neck

  let neckXL = w / 2 - random(headW * 0.2, headW * 0.5);
  let neckXR = w / 2 + random(headW * 0.2, headW * 0.5);
  let neckYO = h / 2;
  let neckYU = h / 2 + random(headH * 0.5, headH * 0.9);
  let neckXS = w / 2;
  let neckYS = neckYU + random(headH * 0.1, headH * 0.4);

  //v Shirt

  let shirtX = w / 2;
  let shirtY = h;

  let shirtW = random(headW, w);
  //v shirt hoehe immer positiv halten, sonst crasht textur-clip
  let shirtH = max(headH * 0.22, neckYS - neckYU * 0.35);

  //////////////////////////////////////////////////////////v EARS

  let EarStyles = ["normal", "elf", "cat", "spike"];
  let eStyle = random(EarStyles);

  // v spike ears
  let earOffsetX = headW / 4;
  let earOffsetY = headH / 3;
  let innerOffsetX = earOffsetX / 2;
  let innerOffsetY = earOffsetY / 2;

  let spikes1X1 = (eye1X + eye2X) / 2 - earOffsetX;
  let spikes1Y1 = h / 2 - headH / 3;
  let spikes1X2 = spikes1X1 - earOffsetX / 2;
  let spikes1Y2 = spikes1Y1 - earOffsetY;
  let spikes1X3 = w / 2 - headW / 8;
  let spikes1Y3 = h / 2 - headH / 2.5;

  let inSpikes1X1 = spikes1X1 + innerOffsetX;
  let inSpikes1Y1 = spikes1Y1 + innerOffsetY;
  let inSpikes1X2 = spikes1X2 + innerOffsetX;
  let inSpikes1Y2 = spikes1Y2 + innerOffsetY;
  let inSpikes1X3 = spikes1X3 + innerOffsetX;
  let inSpikes1Y3 = spikes1Y3 + innerOffsetY;

  let spikes2X1 = (eye1X + eye2X) / 2 + earOffsetX;
  let spikes2Y1 = h / 2 - headH / 3;
  let spikes2X2 = spikes2X1 + earOffsetX / 2;
  let spikes2Y2 = spikes2Y1 - earOffsetY;
  let spikes2X3 = w / 2 + headW / 8;
  let spikes2Y3 = h / 2 - headH / 2.5;

  let inSpikes2X1 = spikes2X1 - innerOffsetX;
  let inSpikes2Y1 = spikes2Y1 + innerOffsetY;
  let inSpikes2X2 = spikes2X2 - innerOffsetX;
  let inSpikes2Y2 = spikes2Y2 + innerOffsetY;
  let inSpikes2X3 = spikes2X3 - innerOffsetX;
  let inSpikes2Y3 = spikes2Y3 + innerOffsetY;

  // v normal ears
  let ear1X = w / 2 - headW * 0.5;
  let ear1Y = h / 2 - random(headH * -0.02, headH * 0.12);
  let ear1W = random(headW * 0.06, headW * 0.18);
  let ear1H = random(headH * 0.18, headH * 0.38);

  let inear1X = ear1X;
  let inear1Y = ear1Y;
  let inear1W = ear1W * 0.78;
  let inear1H = ear1H * 0.78;

  let ear2X = w / 2 + headW * 0.5;
  let ear2Y = ear1Y;
  let ear2W = ear1W;
  let ear2H = ear1H;

  let inear2X = ear2X;
  let inear2Y = ear2Y;
  let inear2W = ear2W * 0.78;
  let inear2H = ear2H * 0.78;

  // v elf ears
  let elfBaseY = h / 2 - random(headH * 0.02, headH * 0.14);
  let leftElfBaseX = w / 2 - headW * 0.48;
  let rightElfBaseX = w / 2 + headW * 0.48;
  let elfTipOffsetX = random(headW * 0.1, headW * 0.2);
  let elfTipOffsetY = random(headH * 0.05, headH * 0.14);

  // v cat ears
  let catBaseY = h / 2 - headH * random(0.43, 0.49);
  let leftCatBaseX1 = w / 2 - headW * 0.36;
  let leftCatBaseX2 = w / 2 - headW * 0.13;
  let rightCatBaseX1 = w / 2 + headW * 0.13;
  let rightCatBaseX2 = w / 2 + headW * 0.36;
  let catTipY = h / 2 - headH * random(0.62, 0.8);
  let leftCatTipX = w / 2 - headW * random(0.24, 0.29);
  let rightCatTipX = w / 2 + headW * random(0.24, 0.29);

  //////////////////////////////////////////////////////v ASSESOIRES
  //////////////////////////////////////////////////////v HAT

  let hat1X = w / 2;
  let hat1Y = h / 2 - headH / 2;

  let hat1W = random(headW * 0.2, headW * 0.35);
  let hat1H = random(10, 50);

  let hat2X = hat1X;
  let hat2Y = hat1Y - hat1H;

  let hat2W = hat1W - random(hat1W * 0.1, hat1W * 0.4);
  let hat2H = hat1H + random(hat1H * 0.2, hat1H * 0.7);

  //////////////////////////////////////////////////////v CHIN

  let chinX = w / 2;
  let chinY = h / 2 + headH / 2;

  let chinW = random(headW * 0.1, headW * 0.2);
  let chinH = random(headW * 0.01, headH * 0.2);

  //////////////////////////////////////////////////////v HAIR

  let hasIroHair = random() < 0.3;
  let cHair = color(baseR * 0.22, baseG * 0.2, baseB * 0.18);

  let hairTopY = h / 2 - headH * 0.5;

  //////////////////////////////////////////////////////v BLUSH

  //leftblush

  let blush1X = eye1X;
  let blush1Y = nose1Y;

  let blush1W = random(headW * 0.1, headH * 0.3);
  let blush1H = random(headH * 0.05, headH * 0.15);

  //leftblush

  let blush2X = eye2X;
  let blush2Y = nose1Y;

  let blush2W = blush1W;
  let blush2H = blush1H;
  //#endregion


  //#region v rendering reihenfolge
  //////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////CODE//////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////

  //v hintergrundflaeche
  background(cBackground);
  noStroke();
  
  //v hintergrund textur praesenter
  const bgTexture = pickTexture(bgTextureImages);
  if (bgTexture) {
    push();
    blendMode(SOFT_LIGHT);
    tint(255, random(95, 155));
    image(bgTexture, 0, 0, width, height);
    pop();
  }

  //#region v hintergrund layer muster
    //////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////BACKGROUND//////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////

  function drawBackgroundLayer(styleName, densityScale) {
    if (styleName === "flower") {
      //v blumen-hintergrund
      genFlower(random(20, 50) * densityScale);
    } else if (styleName === "heart") {
      //v herzen-hintergrund
      genHeart(random(10, 70) * densityScale);
    } else if (styleName === "star") {
      //v sterne-hintergrund
      genStars(random(10, 30) * densityScale);
    } else if (styleName === "bubbles") {
      //v blasen-hintergrund
      genBubbles(random(20, 70) * densityScale);
    } else if (styleName === "confetti") {
      //v konfetti-hintergrund
      genConfetti(random(120, 260) * densityScale);
    } else if (styleName === "waves") {
      //v wellen-hintergrund
      genWaves(random(6, 12) * densityScale);
    } else if (styleName === "stripes") {
      //v streifen-hintergrund
      genStripes(random(12, 28) * densityScale);
    } else if (styleName === "halo") {
      //v ringe-hintergrund
      genHaloRings(random(8, 20) * densityScale);
    }
  }

  function canUseBackgroundStyle(candidate, selectedStyles) {
    const denseStyles = ["flower", "heart", "star"];
    const candidateIsDense = denseStyles.includes(candidate);
    const hasDenseSelected = selectedStyles.some((s) => denseStyles.includes(s));

    if (selectedStyles.includes(candidate)) {
      return false;
    }

    if (candidateIsDense && hasDenseSelected) {
      return false;
    }

    return true;
  }

  let backgroundStyles = ["flower", "heart", "star", "bubbles", "confetti", "waves", "stripes", "halo"];
  let bgStylePrimary = random(backgroundStyles);
  let bgDensityPrimary = random(0.8, 1.45);
  let usedBackgroundStyles = [bgStylePrimary];

  //v hintergrund haupt-layer
  drawBackgroundLayer(bgStylePrimary, bgDensityPrimary);

  if (random() < 0.5) {
    let secondaryOptions = backgroundStyles.filter((s) => canUseBackgroundStyle(s, usedBackgroundStyles));

    if (secondaryOptions.length > 0) {
    let bgStyleSecondary = random(secondaryOptions);
    let bgDensitySecondary = random(0.35, 0.9);

    //v hintergrund zweit-layer
    drawBackgroundLayer(bgStyleSecondary, bgDensitySecondary);
      usedBackgroundStyles.push(bgStyleSecondary);
    }
  }

  if (random() < 0.2) {
    let thirdOptions = backgroundStyles.filter((s) => canUseBackgroundStyle(s, usedBackgroundStyles));

    if (thirdOptions.length > 0) {
      let bgStyleThird = random(thirdOptions);
      let bgDensityThird = random(0.2, 0.6);

      //v hintergrund dritt-layer
      drawBackgroundLayer(bgStyleThird, bgDensityThird);
    }
  }
  //#endregion

  //#region v textur-zuteilung elemente
  //v face reset stroke
  noStroke();

  //v eine feste textur fuer haut (gesicht+nacken) und eine andere fuer shirt
  const faceTexture = pickTexture(textureImages);
  const shirtTexture = pickDifferentTexture(textureImages, faceTexture);
  //#endregion

  

  //#region v gesicht und koerper zeichnen
  //////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////FACE//////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////
  //shapes

  //#region v ohren
  ///////////////////////////////////////////////////////////////////EARS

  if (eStyle === "spike") {
    //v spikeohr links aussen
    texturedTriangle(spikes1X1, spikes1Y1, spikes1X2, spikes1Y2, spikes1X3, spikes1Y3, cSkin, random(20, 42), SOFT_LIGHT);

    //v spikeohr links innen
    fill(cSpikes);
    triangle(
      inSpikes1X1,
      inSpikes1Y1,
      inSpikes1X2,
      inSpikes1Y2,
      inSpikes1X3,
      inSpikes1Y3
    );

    //v spikeohr rechts aussen
    texturedTriangle(spikes2X1, spikes2Y1, spikes2X2, spikes2Y2, spikes2X3, spikes2Y3, cSkin, random(20, 42), SOFT_LIGHT);

    //v spikeohr rechts innen
    fill(cSpikes);
    triangle(
      inSpikes2X1,
      inSpikes2Y1,
      inSpikes2X2,
      inSpikes2Y2,
      inSpikes2X3,
      inSpikes2Y3
    );
  } else if (eStyle === "normal") {
    //v normales linkes ohr
    texturedEllipse(ear1X, ear1Y, ear1W, ear1H, cSkin, random(18, 36), SOFT_LIGHT);

    //v normales linkes innenohr
    fill(cInEar);
    ellipse(inear1X, inear1Y, inear1W, inear1H);

    //v normales rechtes ohr
    texturedEllipse(ear2X, ear2Y, ear2W, ear2H, cSkin, random(18, 36), SOFT_LIGHT);

    //v normales rechtes innenohr
    fill(cInEar);
    ellipse(inear2X, inear2Y, inear2W, inear2H);
  } else if (eStyle === "elf") {
    //v elfenohr links aussen
    texturedTriangle(
      leftElfBaseX,
      elfBaseY - ear1H * 0.22,
      leftElfBaseX,
      elfBaseY + ear1H * 0.22,
      leftElfBaseX - elfTipOffsetX,
      elfBaseY - elfTipOffsetY,
      cSkin,
      random(20, 42),
      SOFT_LIGHT
    );

    //v elfenohr links innen
    fill(cInEar);
    triangle(
      leftElfBaseX - ear1W * 0.12,
      elfBaseY - ear1H * 0.14,
      leftElfBaseX - ear1W * 0.12,
      elfBaseY + ear1H * 0.14,
      leftElfBaseX - elfTipOffsetX * 0.72,
      elfBaseY - elfTipOffsetY * 0.72
    );

    //v elfenohr rechts aussen
    texturedTriangle(
      rightElfBaseX,
      elfBaseY - ear2H * 0.22,
      rightElfBaseX,
      elfBaseY + ear2H * 0.22,
      rightElfBaseX + elfTipOffsetX,
      elfBaseY - elfTipOffsetY,
      cSkin,
      random(20, 42),
      SOFT_LIGHT
    );

    //v elfenohr rechts innen
    fill(cInEar);
    triangle(
      rightElfBaseX + ear2W * 0.12,
      elfBaseY - ear2H * 0.14,
      rightElfBaseX + ear2W * 0.12,
      elfBaseY + ear2H * 0.14,
      rightElfBaseX + elfTipOffsetX * 0.72,
      elfBaseY - elfTipOffsetY * 0.72
    );
  } else if (eStyle === "cat") {
    //v katzenohr links aussen
    texturedTriangle(leftCatBaseX1, catBaseY, leftCatBaseX2, catBaseY, leftCatTipX, catTipY, cSkin, random(20, 42), SOFT_LIGHT);

    //v katzenohr links innen
    fill(cInEar);
    triangle(
      lerp(leftCatBaseX1, leftCatBaseX2, 0.2),
      catBaseY,
      lerp(leftCatBaseX1, leftCatBaseX2, 0.8),
      catBaseY,
      leftCatTipX,
      lerp(catBaseY, catTipY, 0.26)
    );

    //v katzenohr rechts aussen
    texturedTriangle(rightCatBaseX1, catBaseY, rightCatBaseX2, catBaseY, rightCatTipX, catTipY, cSkin, random(20, 42), SOFT_LIGHT);

    //v katzenohr rechts innen
    fill(cInEar);
    triangle(
      lerp(rightCatBaseX1, rightCatBaseX2, 0.2),
      catBaseY,
      lerp(rightCatBaseX1, rightCatBaseX2, 0.8),
      catBaseY,
      rightCatTipX,
      lerp(catBaseY, catTipY, 0.26)
    );
  }
  //#endregion

  //#region v hals und shirt
  ///////////////////////////////////////////////////////////////////NECK

  //shirt
  texturedEllipse(shirtX, shirtY, shirtW, shirtH, cShirt, random(82, 138), MULTIPLY, shirtTexture);

  //neck
  texturedPolygon(
    [
      [neckXL, neckYO],
      [neckXL, neckYU],
      [neckXS, neckYS],
      [neckXR, neckYU],
      [neckXR, neckYO]
    ],
    cNeck,
    random(52, 96),
    OVERLAY,
    faceTexture
  );
  //#endregion

  //#region v haare hinten
  ////////////////////////////////////////////////////////////HAIR BACK

  if (hasIroHair) {
    fill(cHair);
    noStroke();

    const iroH = random(headH * 0.12, headH * 0.28);
    const iroW = random(headW * 0.14, headW * 0.24);
    //v iro-basis
    texturedRectCenter(w / 2, hairTopY + iroH * 0.65, iroW, iroH, cHair, random(20, 40), SOFT_LIGHT);

    //v iro-spitzen
    const spikeCount = floor(random(4, 8));
    for (let i = 0; i < spikeCount; i++) {
      const t = spikeCount === 1 ? 0.5 : i / (spikeCount - 1);
      const spikeX = lerp(w / 2 - iroW * 0.45, w / 2 + iroW * 0.45, t);
      const spikeW = iroW / spikeCount;
      const spikeYTop = hairTopY - random(iroH * 0.15, iroH * 0.6);
      triangle(
        spikeX - spikeW * 0.45,
        hairTopY + iroH * 0.2,
        spikeX + spikeW * 0.45,
        hairTopY + iroH * 0.2,
        spikeX,
        spikeYTop
      );
    }
  }
  //#endregion

  //#region v kinn und kopf
  ////////////////////////////////////////////////////////////HEAD PREP

  ///////////////////////////////////////////////////////////////////doublechin vor kopf fuer besseren merge
  if (random() < 0.5) {
    const chinBlendColor = lerpColor(cSkin, cNeck, 0.18);
    texturedEllipse(
      chinX,
      chinY - chinH * 0.08,
      chinW * 1.05,
      chinH * 0.9,
      chinBlendColor,
      random(28, 52),
      SOFT_LIGHT,
      faceTexture
    );
  }

  ////////////////////////////////////////////////////////////HEAD

  texturedEllipse(w / 2, h / 2, headW, headH, cSkin, random(56, 102), OVERLAY, faceTexture);
  //#endregion

  //#region v gesichtsdetails
  ////////////////////////////////////////////////////////////HAIR FRONT
  ////////////////////////////////////////////////////////////BLUSH

  if (random() < 0.5) {
    fill(cBlush);
    //left blush
    ellipse(blush1X, blush1Y, blush1W, blush1H);
    //right blush
    ellipse(blush2X, blush2Y, blush2W, blush2H);
  }

  if (random() < 0.15) {
    noStroke();
    fill(cFreckle);

    const freckleCount = floor(random(8, 22));
    const freckleSpreadX = random(headW * 0.05, headW * 0.16);
    const freckleSpreadY = random(headH * 0.03, headH * 0.11);

    for (let i = 0; i < freckleCount; i++) {
      const offsetX = random(-freckleSpreadX, freckleSpreadX);
      const offsetY = random(-freckleSpreadY, freckleSpreadY);
      const dotW = random(headW * 0.006, headW * 0.018);
      const dotH = dotW * random(0.8, 1.2);

      //v sommersprossen links
      ellipse(blush1X + offsetX, blush1Y + offsetY, dotW, dotH);
      //v sommersprossen rechts
      ellipse(blush2X - offsetX, blush2Y + offsetY, dotW, dotH);
    }
  }
  //#endregion

  //#region v accessoires
  ///////////////////////////////////////////////////////////////////HAT

  if (random() < 0.2) {
    //v hut-krempe
    texturedRectCenter(hat1X, hat1Y, hat1W, hat1H, cHat, random(24, 46), OVERLAY);
    //v hut-krone
    texturedRectCenter(hat2X, hat2Y, hat2W, hat2H, cHat, random(24, 46), OVERLAY);
  }
  //#endregion

  //#region v augen

  /////////////////////////////////////////////////////////////EYES

  //left undereye
  let ringrad = random(0, 0.05);
  let ringrad2 = random(0, 0.1);
  let ringrad3 = random(0, 0.3);

  if (random() < 0.5) {
    fill(cUnderEye);
    ellipse(eye1X, eye1Y + eye1Y * ringrad, eye1W, eye1H);

    //right undereye
    fill(cUnderEye);
    ellipse(eye2X, eye2Y + eye2Y * ringrad, eye2W, eye2H);

    if (random() < 0.5) {

      fill(cUnderEye2);
      ellipse(eye1X, eye1Y + eye1Y * ringrad2, eye1W, eye1H);
  
      //right undereye
      fill(cUnderEye2);
      ellipse(eye2X, eye2Y + eye2Y * ringrad2, eye2W, eye2H);

      if (random() < 0.5) {

        fill(cUnderEye3);
        ellipse(eye1X, eye1Y + eye1Y * ringrad3, eye1W, eye1H);
    
        //right undereye
        fill(cUnderEye3);
        ellipse(eye2X, eye2Y + eye2Y * ringrad3, eye2W, eye2H);

      }
    }
  }

  //left eye
  fill(cEye);
  ellipse(eye1X, eye1Y, eye1W, eye1H);

  //right eye
  fill(cEye);
  ellipse(eye2X, eye2Y, eye2W, eye2H);

  if (hasStarPupils) {
    //v left pupil star
    noStroke();
    fill(cPupil);
    let leftOuterR = min(pupil1W, pupil1H) * 0.5;
    let leftInnerR = leftOuterR * pupilStarInnerRatio;
    let leftAngle = TWO_PI / pupilStarPoints;
    let leftHalfAngle = leftAngle / 2;

    beginShape();
    for (let a = 0; a < TWO_PI; a += leftAngle) {
      let sx = pupil1X + cos(a + pupilStarRotation) * leftOuterR;
      let sy = pupil1Y + sin(a + pupilStarRotation) * leftOuterR;
      vertex(sx, sy);

      sx = pupil1X + cos(a + leftHalfAngle + pupilStarRotation) * leftInnerR;
      sy = pupil1Y + sin(a + leftHalfAngle + pupilStarRotation) * leftInnerR;
      vertex(sx, sy);
    }
    endShape(CLOSE);

    //v right pupil star
    let rightOuterR = min(pupil2W, pupil2H) * 0.5;
    let rightInnerR = rightOuterR * pupilStarInnerRatio;
    let rightAngle = TWO_PI / pupilStarPoints;
    let rightHalfAngle = rightAngle / 2;

    beginShape();
    for (let a = 0; a < TWO_PI; a += rightAngle) {
      let sx = pupil2X + cos(a + pupilStarRotation) * rightOuterR;
      let sy = pupil2Y + sin(a + pupilStarRotation) * rightOuterR;
      vertex(sx, sy);

      sx = pupil2X + cos(a + rightHalfAngle + pupilStarRotation) * rightInnerR;
      sy = pupil2Y + sin(a + rightHalfAngle + pupilStarRotation) * rightInnerR;
      vertex(sx, sy);
    }
    endShape(CLOSE);
  } else {
    //v left pupil
    fill(cPupil);
    ellipse(pupil1X, pupil1Y, pupil1W, pupil1H);

    //v right pupil
    fill(cPupil);
    ellipse(pupil2X, pupil2Y, pupil2W, pupil2H);
  }

  if (hasEyeHighlights) {
    noStroke();
    fill(255, 255, 255, 220);

    const leftHighlightX = pupil1X - pupil1W * 0.2;
    const leftHighlightY = pupil1Y - pupil1H * 0.2;
    const rightHighlightX = pupil2X - pupil2W * 0.2;
    const rightHighlightY = pupil2Y - pupil2H * 0.2;
    const leftHighlightSize = min(pupil1W, pupil1H) * eyeHighlightScale;
    const rightHighlightSize = min(pupil2W, pupil2H) * eyeHighlightScale;

    if (eyeHighlightShape === "circle") {
      //v augenglanz links kreis
      ellipse(leftHighlightX, leftHighlightY, leftHighlightSize, leftHighlightSize);
      //v augenglanz rechts kreis
      ellipse(rightHighlightX, rightHighlightY, rightHighlightSize, rightHighlightSize);
    } else {
      //v augenglanz links stern
      beginShape();
      for (let a = 0; a < TWO_PI; a += TWO_PI / 5) {
        let sx = leftHighlightX + cos(a) * (leftHighlightSize * 0.5);
        let sy = leftHighlightY + sin(a) * (leftHighlightSize * 0.5);
        vertex(sx, sy);
        sx = leftHighlightX + cos(a + PI / 5) * (leftHighlightSize * 0.24);
        sy = leftHighlightY + sin(a + PI / 5) * (leftHighlightSize * 0.24);
        vertex(sx, sy);
      }
      endShape(CLOSE);

      //v augenglanz rechts stern
      beginShape();
      for (let a = 0; a < TWO_PI; a += TWO_PI / 5) {
        let sx = rightHighlightX + cos(a) * (rightHighlightSize * 0.5);
        let sy = rightHighlightY + sin(a) * (rightHighlightSize * 0.5);
        vertex(sx, sy);
        sx = rightHighlightX + cos(a + PI / 5) * (rightHighlightSize * 0.24);
        sy = rightHighlightY + sin(a + PI / 5) * (rightHighlightSize * 0.24);
        vertex(sx, sy);
      }
      endShape(CLOSE);
    }
  }
  //#endregion

  //#region v augenbrauen
  ////////////////////////////////////////////////////////////////EYEBROW

  stroke(cEyebrow);
  let randomCap = random(1, 2);

  if (randomCap > 1.5) {
    strokeCap(ROUND);
  } else {
    strokeCap(SQUARE);
  }

  stroke(cEyebrow);

  //left eyebrow
  strokeWeight(random(eye1H * 0.1, eye1H * 0.6));
  line(brow1X1, brow1Y1, brow1X2, brow1Y2);

  //right eyebrow
  strokeWeight(random(eye2H * 0.1, eye2H * 0.6));
  line(brow2X1, brow2Y1, brow2X2, brow2Y2);
  //#endregion

  //#region v mund
  /////////////////////////////////////////////////////////////////MOUTH

  if (headW > headH) {
    lipvol = random(headH * 0.01, headH * 0.1);
  } else {
    lipvol = random(headW * 0.01, headW * 0.1);
  }

  let mShape = random(MouthShapes);

  if (mShape === "normal") {
    //v mund: normal-linie
    stroke(cLip);
    strokeCap(ROUND);
    strokeWeight(lipvol);

    line(normX1, normY1, normX2, normY2);
  } else if (mShape === "o") {
    //v mund: o-form
    stroke(cLip);
    strokeWeight(random(mouthOW * 0.1, mouthOH * 0.2));
    fill(cMouth);

    ellipse(mouthOX, mouthOY, mouthOW, mouthOH);
  } else if (mShape === "fun") {
    //v mund: fun-arc
    strokeWeight(lipvol * 0.3);
    fill(cMouth);
    stroke(cLip);

    arc(funX, funY, funW, funH, funStart, funStop, CHORD);
  } else if (mShape === "smile") {
    //v mund: laecheln
    noFill();
    stroke(cLip);
    strokeWeight(max(lipvol * 0.6, 2));
    arc(smileX, smileY, smileW, smileH, 0, PI, OPEN);
  } else if (mShape === "sad") {
    //v mund: traurig
    noFill();
    stroke(cLip);
    strokeWeight(max(lipvol * 0.6, 2));
    arc(sadX, sadY, sadW, sadH, PI, TWO_PI, OPEN);
  } else if (mShape === "zigzag") {
    //v mund: zickzack
    noFill();
    stroke(cLip);
    strokeWeight(max(lipvol * 0.45, 2));
    beginShape();
    vertex(zigX1, zigY);
    vertex(lerp(zigX1, zigX2, 0.25), zigY - zigAmp);
    vertex(lerp(zigX1, zigX2, 0.5), zigY + zigAmp);
    vertex(lerp(zigX1, zigX2, 0.75), zigY - zigAmp);
    vertex(zigX2, zigY);
    endShape();
  } else if (mShape === "teeth") {
    //v mund: zaehne-rahmen
    rectMode(CENTER);
    stroke(cLip);
    strokeWeight(max(lipvol * 0.22, 1.1));
    fill(255);
    rect(teethX, teethY, teethW, teethH, teethH * 0.15);

    const dividerColor = lerpColor(cLip, color(255), 0.6);
    stroke(dividerColor);
    strokeWeight(max(lipvol * 0.08, 0.7));

    const teethLeft = teethX - teethW * 0.5;
    const teethRight = teethX + teethW * 0.5;
    const teethTop = teethY - teethH * 0.5;
    const teethBottom = teethY + teethH * 0.5;

    //v zahnreihe-trennung horizontal
    line(teethLeft, teethY, teethRight, teethY);

    const dividerCount = floor(random(5, 9));
    for (let i = 1; i < dividerCount; i++) {
      const dividerX = lerp(teethLeft, teethRight, i / dividerCount);
      //v zahnreihe-trennung vertikal
      line(dividerX, teethTop + teethH * 0.1, dividerX, teethBottom - teethH * 0.1);
    }
  }
  //#endregion

  //#region v nase
  //////////////////////////////////////////////////////////////////NOSE

  noStroke();

  //v zweite versetzte nase subtiler und nicht immer aktiv
  if (random() < 0.65) {
    const noseOffsetX = nose1W * random(0.02, 0.06);
    const noseOffsetY = nose1H * random(0.03, 0.1);
    fill(red(cNoseShadow), green(cNoseShadow), blue(cNoseShadow), random(38, 72));
    ellipse(nose1X + noseOffsetX, nose1Y + noseOffsetY, nose1W, nose1H);

    rectMode(CORNER);
    rect(
      nose2X + noseOffsetX,
      nose2Y + noseOffsetY,
      nose2W,
      nose2H,
      noseR
    );
  }

  //nosebumb
  fill(cNose);
  ellipse(nose1X, nose1Y, nose1W, nose1H);

  //noseleg
  rectMode(CORNER);
  fill(cNose);
  rect(nose2X, nose2Y, nose2W, nose2H, noseR);

  if (hasSeptumPiercing) {
    noFill();
    stroke(lerpColor(cMouth, cSkin, 0.35));
    strokeWeight(random(2, 4));

    const septumW = random(headW * 0.035, headW * 0.09);
    const septumH = septumW * random(0.6, 1.05);
    const septumY = nose1Y + nose1H * random(0.35, 0.62);

    //v septum piercing
    arc(nose1X, septumY, septumW, septumH, 0, PI);
    noStroke();
  }
  //#endregion


  //#region v brille

    /// glasses

  if (random() < 0.1) {
    const eyeGap = eye2X - eye1X;
    const biggerEyeW = max(eye1W, eye2W);
    const biggerEyeH = max(eye1H, eye2H);

    if (eyeGap > biggerEyeW * 1.35) {
      push();
      noFill();
      stroke(random(frameColorOptions));
      const frameWeight = random(6, 20);
      strokeWeight(frameWeight);
      strokeCap(ROUND);
      strokeJoin(ROUND);

      const minLensW = biggerEyeW + random(biggerEyeW * 0.2, biggerEyeW * 0.5);
      const minBridgeSpan = max(frameWeight * 1.2, 6);
      const maxLensW = eyeGap - minBridgeSpan;

      if (maxLensW <= minLensW) {
        pop();
      } else {
        const lensW = random(minLensW, maxLensW);
        const lensH = biggerEyeH + random(biggerEyeH * 0.25, biggerEyeH * 0.8);
      const frameCurve = random(0.2, 0.55);
        const bridgeY = (eye1Y + eye2Y) / 2 + random(-lensH * 0.08, lensH * 0.08);
      const style = floor(random(3));
        let drawnLensW = lensW;

        if (style === 0) {
          //v brille: runde glaeser
          ellipse(eye1X, eye1Y, lensW, lensH);
          ellipse(eye2X, eye2Y, lensW, lensH);
        } else if (style === 1) {
          //v brille: eckige glaeser
          rectMode(CENTER);
          rect(eye1X, eye1Y, lensW, lensH, lensH * frameCurve);
          rect(eye2X, eye2Y, lensW, lensH, lensH * frameCurve);
        } else {
          //v brille: schmale runde glaeser
          drawnLensW = lensW * 0.95;
          ellipse(eye1X, eye1Y, drawnLensW, lensH * 0.95);
          ellipse(eye2X, eye2Y, drawnLensW, lensH * 0.95);
        }

        const leftLensEdge = eye1X + drawnLensW / 2;
        const rightLensEdge = eye2X - drawnLensW / 2;
        const bridgeInset = frameWeight * 0.25;
        const bridgeLeft = leftLensEdge + bridgeInset;
        const bridgeRight = rightLensEdge - bridgeInset;

        if (bridgeRight > bridgeLeft) {
          //v brille: mittelsteg
          line(bridgeLeft, bridgeY, bridgeRight, bridgeY);
        }
      }

      pop();
    }
  }
  //#endregion
  //#endregion
  //#endregion

}

//#region v helper-funktionen
  //////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////FUNCTIONS//////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////

  //#region v hintergrund-motive
  function Flower(x, y, size) {
    //v blumen-stiel
    strokeWeight(size*0.1);
    stroke(random(150, 200), random(220, 255), random(150, 200));
    line(x,y,x,height);

    noStroke();
    fill(random(180, 255), random(120, 180), random(120, 180));
    //v blumen-blaetter
    circle(x - size / 2, y, size*0.7); // Links
    circle(x + size / 2, y, size*0.7); // Rechts
    circle(x, y - size / 2, size*0.7); // Oben
    circle(x, y + size / 2, size*0.7); // Unten
    circle(x - size / 3, y - size / 3, size*0.7); // Oben Links
    circle(x + size / 3, y + size / 3, size*0.7); // Unten Rechts
    circle(x - size / 3, y + size / 3, size*0.7); // Unten Links
    circle(x + size / 3, y - size / 3, size*0.7); // Oben Rechts

    //v blumen-mitte
    fill(random(220, 255), random(180, 235), random(100, 150));
    circle(x, y, size);
  }
  
  function genFlower(count) {

    for (let i = 0; i < count; i++) {
      let x = random(width);
      let y = random(height);
      let size = random(width * 0.01, width * 0.05); 
      Flower(x, y, size);
    }
  }

  function Heart(x, y, size) {

    const isOutlineHeart = random() < 0.45;

    if (isOutlineHeart) {
      //v herz-kontur ungefuellt
      noFill();
      stroke(random(180, 255), random(120, 180), random(120, 180), 210);
      strokeWeight(random(size * 0.04, size * 0.1));
    } else {
      //v herz-flaeche
      fill(random(180, 255), random(120, 180), random(120, 180));
      noStroke();
    }
    
    //v herz-kontur
    beginShape();
    vertex(x, y + size / 4);
    bezierVertex(x - size / 2, y - size / 2, x - size, y + size / 3, x, y + size);
    bezierVertex(x + size, y + size / 3, x + size / 2, y - size / 2, x, y + size / 4);
    endShape(CLOSE);
  }
  
  function genHeart(count) {
    for (let i = 0; i < count; i++) {
      let x = random(width);
      let y = random(height);
      let size = random(width * 0.05, width * 0.1);
      Heart(x, y, size);
    }
  }

  function Star(x, y, radius1, radius2, npoints) {

    let angle = TWO_PI / npoints;
    let halfAngle = angle / 2.0;

    const isOutlineStar = random() < 0.45;

    if (isOutlineStar) {
      //v stern-kontur ungefuellt
      noFill();
      stroke(random(180, 255), random(120, 180), random(120, 180), 210);
      strokeWeight(random(radius2 * 0.04, radius2 * 0.12));
    } else {
      //v stern-flaeche
      fill(random(180, 255), random(120, 180), random(120, 180));
      noStroke();
    }

    beginShape();

    for (let a = 0; a < TWO_PI; a += angle) {

      let sx = x + cos(a) * radius2;
      let sy = y + sin(a) * radius2;

      vertex(sx, sy);

      sx = x + cos(a + halfAngle) * radius1;
      sy = y + sin(a + halfAngle) * radius1;
      
      vertex(sx, sy);
    }

    endShape(CLOSE);
  }
  
  function genStars(count) {

    for (let i = 0; i < count; i++) {

      let x = random(width);
      let y = random(height);
      let size = random(width * 0.02, width * 0.05); 
      Star(x, y, size, size / 2, 5);

    }
  }

  function genBubbles(count) {

    for (let i = 0; i < count; i++) {
      let x = random(width);
      let y = random(height);
      let d = random(width * 0.02, width * 0.12);

      //v blase aussen
      noFill();
      strokeWeight(random(1, 4));
      stroke(random(170, 255), random(170, 255), random(170, 255), 160);
      ellipse(x, y, d, d);

      //v blase highlight
      noStroke();
      fill(255, 255, 255, 90);
      ellipse(x - d * 0.2, y - d * 0.2, d * 0.2, d * 0.2);
    }

    noStroke();
  }

  function genConfetti(count) {

    rectMode(CENTER);

    for (let i = 0; i < count; i++) {
      let x = random(width);
      let y = random(height);
      let w = random(width * 0.006, width * 0.018);
      let h = random(width * 0.006, width * 0.018);

      //v konfetti teil
      fill(random(100, 255), random(100, 255), random(100, 255), 190);
      push();
      translate(x, y);
      rotate(random(TWO_PI));
      rect(0, 0, w, h, w * 0.3);
      pop();
    }

    rectMode(CORNER);
  }

  function genWaves(count) {

    noFill();

    for (let i = 0; i < count; i++) {
      let yBase = map(i, 0, count - 1, height * 0.08, height * 0.92);
      let amp = random(height * 0.01, height * 0.05);

      //v wellenlinie
      strokeWeight(random(1, 4));
      stroke(random(120, 255), random(120, 255), random(120, 255), 150);
      beginShape();
      for (let x = 0; x <= width; x += width * 0.025) {
        let y = yBase + sin(x * 0.015 + i * 0.8) * amp;
        vertex(x, y);
      }
      endShape();
    }

    noStroke();
  }

  function genStripes(count) {

    let stripeW = width / count;

    for (let i = 0; i < count; i++) {
      //v streifen block
      fill(random(80, 220), random(80, 220), random(80, 220), random(70, 140));
      rect(i * stripeW, 0, stripeW * 1.06, height);
    }
  }

  function genHaloRings(count) {

    noFill();
    let cx = random(width * 0.25, width * 0.75);
    let cy = random(height * 0.2, height * 0.8);

    for (let i = 0; i < count; i++) {
      let d = map(i, 0, count - 1, width * 0.05, width * 1.1);

      //v ring
      strokeWeight(random(1, 3));
      stroke(random(120, 255), random(120, 255), random(120, 255), 110);
      ellipse(cx, cy, d, d * random(0.9, 1.1));
    }

    noStroke();
  }
  //#endregion

  //#region v textur-helpers
  function texturedEllipse(x, y, w, h, baseColor, alphaValue, blendModeType, fixedTexture = null) {
    const safeW = abs(w);
    const safeH = abs(h);

    if (safeW < 1 || safeH < 1) {
      return;
    }

    fill(baseColor);
    noStroke();
    ellipse(x, y, safeW, safeH);

    if (textureImages.length === 0) {
      return;
    }

    const tex = fixedTexture || pickTexture(textureImages);
    if (!tex) {
      return;
    }

    push();
    drawingContext.save();
    drawingContext.beginPath();
    drawingContext.ellipse(x, y, safeW * 0.5, safeH * 0.5, 0, 0, TWO_PI);
    drawingContext.clip();
    blendMode(blendModeType);
    tint(255, alphaValue);
    image(tex, x - safeW * 0.5, y - safeH * 0.5, safeW, safeH);
    drawingContext.restore();
    pop();
  }

  function texturedRectCenter(x, y, w, h, baseColor, alphaValue, blendModeType, fixedTexture = null) {
    const safeW = abs(w);
    const safeH = abs(h);

    if (safeW < 1 || safeH < 1) {
      return;
    }

    rectMode(CENTER);
    fill(baseColor);
    noStroke();
    rect(x, y, safeW, safeH);

    if (textureImages.length === 0) {
      return;
    }

    const tex = fixedTexture || pickTexture(textureImages);
    if (!tex) {
      return;
    }

    push();
    drawingContext.save();
    drawingContext.beginPath();
    drawingContext.rect(x - safeW * 0.5, y - safeH * 0.5, safeW, safeH);
    drawingContext.clip();
    blendMode(blendModeType);
    tint(255, alphaValue);
    image(tex, x - safeW * 0.5, y - safeH * 0.5, safeW, safeH);
    drawingContext.restore();
    pop();
  }

  function texturedTriangle(x1, y1, x2, y2, x3, y3, baseColor, alphaValue, blendModeType, fixedTexture = null) {
    fill(baseColor);
    noStroke();
    triangle(x1, y1, x2, y2, x3, y3);

    if (textureImages.length === 0) {
      return;
    }

    const minX = min(x1, x2, x3);
    const minY = min(y1, y2, y3);
    const maxX = max(x1, x2, x3);
    const maxY = max(y1, y2, y3);
    const tex = fixedTexture || pickTexture(textureImages);
    if (!tex) {
      return;
    }

    push();
    drawingContext.save();
    drawingContext.beginPath();
    drawingContext.moveTo(x1, y1);
    drawingContext.lineTo(x2, y2);
    drawingContext.lineTo(x3, y3);
    drawingContext.closePath();
    drawingContext.clip();
    blendMode(blendModeType);
    tint(255, alphaValue);
    image(tex, minX, minY, max(1, maxX - minX), max(1, maxY - minY));
    drawingContext.restore();
    pop();
  }
  //#endregion

  //#region v textur-auswahl

  function pickTexture(pool) {
    if (!pool || pool.length === 0) {
      return null;
    }

    const validPool = pool.filter((img) => img && img.width > 1 && img.height > 1);
    if (validPool.length === 0) {
      return null;
    }

    return random(validPool);
  }

  function pickDifferentTexture(pool, avoidTexture) {
    const tex = pickTexture(pool);
    if (!tex || !avoidTexture || pool.length < 2) {
      return tex;
    }

    const validPool = pool.filter((img) => img && img.width > 1 && img.height > 1 && img !== avoidTexture);
    if (validPool.length === 0) {
      return tex;
    }

    return random(validPool);
  }
  //#endregion

  //#region v polygon textur helper

  function texturedPolygon(points, baseColor, alphaValue, blendModeType, fixedTexture = null) {
    if (!points || points.length < 3) {
      return;
    }

    fill(baseColor);
    noStroke();
    beginShape();
    for (let i = 0; i < points.length; i++) {
      vertex(points[i][0], points[i][1]);
    }
    endShape(CLOSE);

    const tex = fixedTexture || pickTexture(textureImages);
    if (!tex) {
      return;
    }

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (let i = 0; i < points.length; i++) {
      minX = min(minX, points[i][0]);
      minY = min(minY, points[i][1]);
      maxX = max(maxX, points[i][0]);
      maxY = max(maxY, points[i][1]);
    }

    push();
    drawingContext.save();
    drawingContext.beginPath();
    drawingContext.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
      drawingContext.lineTo(points[i][0], points[i][1]);
    }
    drawingContext.closePath();
    drawingContext.clip();
    blendMode(blendModeType);
    tint(255, alphaValue);
    image(tex, minX, minY, max(1, maxX - minX), max(1, maxY - minY));
    drawingContext.restore();
    pop();
  }
  //#endregion

//#endregion

function windowResized() {
  //v canvas auf fenstergroesse anpassen
  resizeCanvas(windowWidth, windowHeight);
}