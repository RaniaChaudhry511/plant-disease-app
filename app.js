const translations = {
  en: {
    pageTitle: "LeafCare | Plant health assistant",
    eyebrow: "PLANT HEALTH ASSISTANT",
    title: "A little help for a healthier plant.",
    intro: "Share a clear photo of a leaf and get an AI-powered suggestion in seconds.",
    uploadTitle: "Add a leaf photo",
    uploadHint: "For best results, use a well-lit photo of one leaf.",
    dropTitle: "Drop your image here",
    dropSubtitle: "or choose a file from your device",
    fileTypes: "JPG, JPEG or PNG",
    browse: "Choose image",
    remove: "Remove",
    analyze: "Analyze leaf",
    loading: "Preparing the plant model…",
    ready: "Model ready. Add a photo to get started.",
    resultTitle: "Your suggestions",
    resultHint: "The three closest matches will appear here.",
    empty: "Your results will appear after you add a photo.",
    disclaimer: "This is a suggestion only and is not a substitute for advice from a plant-care expert.",
    aboutAppTitle: "About this app",
    lowConfidence: "The model is not confident about this photo. Try a closer, well-lit photo of a single leaf.",
    footer: "Made to help you care for what grows.",
    localNote: "Your photo stays on this device.",
    modelError: "We couldn't load the plant model. Refresh the page and try again.",
    labelsError: "We couldn't load the plant labels. Refresh the page and try again.",
    imageError: "That image couldn't be opened. Please choose another JPG, JPEG or PNG image.",
    unsupported: "Please choose a JPG, JPEG or PNG image.",
    inferenceError: "We couldn't analyze that image. Please try another clear leaf photo.",
    analyzing: "Analyzing your photo…",
    noImage: "Choose a leaf photo first.",
    switchLanguage: "Switch to Urdu",
    previewAlt: "Selected leaf preview"
  },
  ur: {
    pageTitle: "لیف کیئر | پودوں کی صحت کا معاون",
    eyebrow: "پودوں کی صحت کا معاون",
    title: "صحت مند پودے کے لیے تھوڑی سی مدد۔",
    intro: "پتے کی صاف تصویر دیں اور چند سیکنڈ میں اے آئی سے ایک تجویز حاصل کریں۔",
    uploadTitle: "پتے کی تصویر شامل کریں",
    uploadHint: "بہترین نتیجے کے لیے ایک پتے کی روشن اور صاف تصویر لیں۔",
    dropTitle: "اپنی تصویر یہاں چھوڑیں",
    dropSubtitle: "یا اپنے آلے سے فائل منتخب کریں",
    fileTypes: "JPG، JPEG یا PNG",
    browse: "تصویر منتخب کریں",
    remove: "ہٹائیں",
    analyze: "پتے کا تجزیہ کریں",
    loading: "پودے کا ماڈل تیار ہو رہا ہے…",
    ready: "ماڈل تیار ہے۔ شروع کرنے کے لیے تصویر شامل کریں۔",
    resultTitle: "آپ کے لیے تجاویز",
    resultHint: "تین قریب ترین نتائج یہاں دکھائے جائیں گے۔",
    empty: "تصویر شامل کرنے کے بعد آپ کے نتائج یہاں دکھائی دیں گے۔",
    disclaimer: "یہ صرف ایک تجویز ہے، پودوں کی دیکھ بھال کے ماہر کے مشورے کا متبادل نہیں۔",
    aboutAppTitle: "اس ایپ کے بارے میں",
    lowConfidence: "ماڈل کو اس تصویر کے بارے میں یقین نہیں ہے۔ ایک پتے کی قریب سے، اچھی روشنی میں لی گئی تصویر آزمائیں۔",
    footer: "آپ کے پودوں کی دیکھ بھال میں مدد کے لیے۔",
    localNote: "آپ کی تصویر اسی آلے پر رہتی ہے۔",
    modelError: "پودے کا ماڈل لوڈ نہیں ہو سکا۔ صفحہ تازہ کر کے دوبارہ کوشش کریں۔",
    labelsError: "پودوں کے نام لوڈ نہیں ہو سکے۔ صفحہ تازہ کر کے دوبارہ کوشش کریں۔",
    imageError: "تصویر نہیں کھل سکی۔ کوئی دوسری JPG، JPEG یا PNG تصویر منتخب کریں۔",
    unsupported: "براہ کرم JPG، JPEG یا PNG تصویر منتخب کریں۔",
    inferenceError: "تصویر کا تجزیہ نہیں ہو سکا۔ پتے کی کوئی اور صاف تصویر آزمائیں۔",
    analyzing: "تصویر کا تجزیہ ہو رہا ہے…",
    noImage: "پہلے پتے کی تصویر منتخب کریں۔",
    switchLanguage: "Switch to English",
    previewAlt: "منتخب کردہ پتے کی تصویر"
  }
};

const imageInput = document.getElementById("image-input");
const dropzone = document.getElementById("dropzone");
const previewWrap = document.getElementById("preview-wrap");
const imagePreview = document.getElementById("image-preview");
const previewName = document.getElementById("preview-name");
const analyzeButton = document.getElementById("analyze-button");
const modelStatus = document.getElementById("model-status");
const emptyState = document.getElementById("empty-state");
const predictionsElement = document.getElementById("predictions");
const confidenceWarning = document.getElementById("confidence-warning");
const resultMessage = document.getElementById("result-message");
const languageToggle = document.getElementById("language-toggle");
const aboutToggle = document.getElementById("about-toggle");
const aboutPanel = document.getElementById("about-panel");
const aboutPanelContent = document.getElementById("about-panel-content");

let language = "en";
let session = null;
let labels = null;
let selectedFile = null;
let previewUrl = null;
let isAnalyzing = false;

function translate(key) {
  return translations[language][key];
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ur" ? "rtl" : "ltr";
  document.title = translate("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translate(key);
  });
  document.querySelectorAll("[data-about-language]").forEach((paragraph) => {
    paragraph.hidden = paragraph.dataset.aboutLanguage !== language;
  });

  languageToggle.textContent = language === "en" ? "اردو" : "English";
  languageToggle.setAttribute("aria-label", translate("switchLanguage"));
  imagePreview.alt = translate("previewAlt");

  if (modelStatus.dataset.messageKey) {
    modelStatus.textContent = translate(modelStatus.dataset.messageKey);
  }
  if (resultMessage.dataset.messageKey) {
    resultMessage.textContent = translate(resultMessage.dataset.messageKey);
  }
}

function toggleAboutPanel() {
  const isExpanded = aboutToggle.getAttribute("aria-expanded") === "true";
  aboutToggle.setAttribute("aria-expanded", String(!isExpanded));
  aboutPanelContent.setAttribute("aria-hidden", String(isExpanded));
  aboutPanelContent.inert = isExpanded;
  aboutPanel.classList.toggle("is-open", !isExpanded);
}

function setModelStatus(key, isError) {
  modelStatus.dataset.messageKey = key;
  modelStatus.textContent = translate(key);
  modelStatus.classList.toggle("is-error", Boolean(isError));
}

function showResultMessage(key, isError) {
  resultMessage.dataset.messageKey = key;
  resultMessage.textContent = translate(key);
  resultMessage.classList.toggle("is-error", Boolean(isError));
  resultMessage.hidden = false;
}

function clearResultMessage() {
  resultMessage.hidden = true;
  resultMessage.textContent = "";
  delete resultMessage.dataset.messageKey;
  resultMessage.classList.remove("is-error");
}

function isSupportedImage(file) {
  const extension = file.name.split(".").pop().toLowerCase();
  return ["jpg", "jpeg", "png"].includes(extension);
}

function setSelectedFile(file) {
  if (!file || !isSupportedImage(file)) {
    showResultMessage("unsupported", true);
    return;
  }

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }

  selectedFile = file;
  previewUrl = URL.createObjectURL(file);
  imagePreview.src = previewUrl;
  imagePreview.alt = translate("previewAlt");
  previewName.textContent = file.name;
  previewWrap.hidden = false;
  dropzone.hidden = true;
  emptyState.hidden = false;
  predictionsElement.hidden = true;
  predictionsElement.replaceChildren();
  confidenceWarning.hidden = true;
  clearResultMessage();
  analyzeButton.disabled = !session || isAnalyzing;
}

function clearSelectedFile() {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }
  selectedFile = null;
  imageInput.value = "";
  imagePreview.removeAttribute("src");
  previewWrap.hidden = true;
  dropzone.hidden = false;
  analyzeButton.disabled = true;
  predictionsElement.hidden = true;
  predictionsElement.replaceChildren();
  confidenceWarning.hidden = true;
  emptyState.hidden = false;
  clearResultMessage();
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);
    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Image could not be decoded."));
    };
    image.src = objectUrl;
  });
}

async function createInputTensor(file) {
  const image = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = 224;
  canvas.height = 224;
  const context = canvas.getContext("2d", { willReadFrequently: true });

  if (!context) {
    throw new Error("Canvas is unavailable.");
  }

  context.drawImage(image, 0, 0, 224, 224);
  const pixels = context.getImageData(0, 0, 224, 224).data;
  const input = new Float32Array(3 * 224 * 224);
  const means = [0.485, 0.456, 0.406];
  const standardDeviations = [0.229, 0.224, 0.225];
  const planeSize = 224 * 224;

  // Canvas pixels are RGB(A); store normalized RGB values in NCHW planes.
  for (let pixel = 0; pixel < planeSize; pixel += 1) {
    for (let channel = 0; channel < 3; channel += 1) {
      const value = pixels[pixel * 4 + channel] / 255;
      input[channel * planeSize + pixel] =
        (value - means[channel]) / standardDeviations[channel];
    }
  }

  return new ort.Tensor("float32", input, [1, 3, 224, 224]);
}

function softmax(values) {
  let maximum = -Infinity;
  for (let index = 0; index < values.length; index += 1) {
    if (values[index] > maximum) maximum = values[index];
  }

  const probabilities = new Float64Array(values.length);
  let total = 0;
  for (let index = 0; index < values.length; index += 1) {
    probabilities[index] = Math.exp(values[index] - maximum);
    total += probabilities[index];
  }

  for (let index = 0; index < probabilities.length; index += 1) {
    probabilities[index] /= total;
  }
  return probabilities;
}

function readableLabel(label) {
  return label.replace(/___/g, " - ").replace(/_/g, " ");
}

function renderPredictions(probabilities) {
  const ranked = Array.from(probabilities, (probability, index) => ({
    probability,
    index
  }))
    .sort((left, right) => right.probability - left.probability)
    .slice(0, 3);

  predictionsElement.replaceChildren();
  // Warn only when the highest class probability is below 60%.
  confidenceWarning.hidden = ranked[0].probability >= 0.6;
  ranked.forEach(({ probability, index }) => {
    const row = document.createElement("div");
    row.className = "prediction";

    const meta = document.createElement("div");
    meta.className = "prediction-meta";

    const name = document.createElement("span");
    name.className = "prediction-name";
    name.textContent = readableLabel(labels[index]);

    const percent = document.createElement("span");
    percent.className = "prediction-percent";
    percent.textContent = `${(probability * 100).toFixed(1)}%`;

    const track = document.createElement("div");
    track.className = "progress-track";
    track.setAttribute("aria-hidden", "true");

    const fill = document.createElement("div");
    fill.className = "progress-fill";
    fill.style.width = `${Math.max(probability * 100, 1)}%`;

    meta.append(name, percent);
    track.append(fill);
    row.append(meta, track);
    predictionsElement.append(row);
  });

  emptyState.hidden = true;
  predictionsElement.hidden = false;
  clearResultMessage();
}

async function analyzeImage() {
  if (!selectedFile) {
    showResultMessage("noImage", true);
    return;
  }
  if (!session) return;

  isAnalyzing = true;
  analyzeButton.disabled = true;
  setModelStatus("analyzing", false);
  clearResultMessage();

  try {
    const tensor = await createInputTensor(selectedFile);
    const output = await session.run({ input: tensor });
    const scores = output.output.data;
    renderPredictions(softmax(scores));
    setModelStatus("ready", false);
  } catch (error) {
    console.error("Plant image analysis failed:", error);
    showResultMessage(
      error instanceof Error && error.message === "Image could not be decoded."
        ? "imageError"
        : "inferenceError",
      true
    );
    setModelStatus("ready", false);
  } finally {
    isAnalyzing = false;
    analyzeButton.disabled = !selectedFile || !session;
  }
}

async function initializeModel() {
  try {
    if (!window.ort) {
      throw new Error("ONNX Runtime did not load.");
    }

    ort.env.wasm.wasmPaths = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/";
    const labelsResponse = await fetch("./labels.json");
    if (!labelsResponse.ok) {
      throw new Error("labels");
    }
    const loadedLabels = await labelsResponse.json();
    if (!Array.isArray(loadedLabels) || loadedLabels.length !== 38) {
      throw new Error("labels");
    }

    const modelResponse = await fetch("./plant_model.onnx");
    if (!modelResponse.ok) {
      throw new Error("model");
    }
    const modelData = await modelResponse.arrayBuffer();

    // Keep one session for the page and reuse it for every prediction.
    const loadedSession = await ort.InferenceSession.create(modelData);
    labels = loadedLabels;
    session = loadedSession;
    analyzeButton.disabled = !selectedFile;
    setModelStatus("ready", false);
  } catch (error) {
    console.error("Plant model initialization failed:", error);
    setModelStatus(
      error instanceof Error && error.message === "labels" ? "labelsError" : "modelError",
      true
    );
  }
}

languageToggle.addEventListener("click", () => {
  setLanguage(language === "en" ? "ur" : "en");
});

aboutToggle.addEventListener("click", toggleAboutPanel);

imageInput.addEventListener("change", (event) => {
  const [file] = event.target.files;
  if (file) setSelectedFile(file);
});

document.getElementById("remove-image").addEventListener("click", clearSelectedFile);
analyzeButton.addEventListener("click", analyzeImage);

["dragenter", "dragover"].forEach((eventName) => {
  dropzone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropzone.classList.add("is-dragging");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  dropzone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropzone.classList.remove("is-dragging");
  });
});

dropzone.addEventListener("drop", (event) => {
  const [file] = event.dataTransfer.files;
  if (file) setSelectedFile(file);
});

window.addEventListener("beforeunload", () => {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
});

initializeModel();
