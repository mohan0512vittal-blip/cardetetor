let model;

async function loadModel() {
  document.getElementById("result").innerText = "Loading model...";
  
  // Replace this URL with your hosted model.json link
  const MODEL_URL = "https://yourusername.github.io/models/carnet/model.json";
  
  model = await tf.loadLayersModel(MODEL_URL);
  document.getElementById("result").innerText = "Model loaded! Upload a car image.";
}

loadModel();

document.getElementById("upload").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const img = document.getElementById("preview");
  img.src = URL.createObjectURL(file);

  img.onload = async () => {
    const tensor = tf.browser.fromPixels(img)
      .resizeNearestNeighbor([224, 224])
      .toFloat()
      .div(tf.scalar(255.0))
      .expandDims();

    const prediction = model.predict(tensor);
    const classId = prediction.argMax(-1).dataSync()[0];
    document.getElementById("result").innerText = "Prediction: " + CAR_CLASSES[classId];
  };
});
