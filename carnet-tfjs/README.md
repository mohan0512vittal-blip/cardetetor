# Car Identifier (TensorFlow.js)

This project identifies the make/model/year of cars using a Stanford Cars model in TensorFlow.js.

## Setup

1. Host your TensorFlow.js model (model.json + weight files) somewhere public.
2. Replace the `MODEL_URL` in `script.js` with your hosted model link.
3. Open `index.html` in a browser.
4. Upload a car image to see the prediction.

## Notes

- The model must be trained on Stanford Cars (196 classes).
- Labels for all 196 classes should be in `labels.js`.
