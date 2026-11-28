# LeafCare

LeafCare is a static, frontend-only plant leaf suggestion app. Inference runs in the browser with ONNX Runtime Web. The image is not uploaded to a server.

## Local testing

1. Keep `index.html`, `style.css`, `app.js`, `labels.json`, and `plant_model.onnx` in the same folder.
2. Open a terminal in this folder and run:

   ```sh
   python -m http.server
   ```

3. Open [http://localhost:8000](http://localhost:8000).

Use the local web server instead of opening `index.html` from `file://`; the browser blocks the model and label `fetch()` requests from a file URL.

## Deploy to Vercel

1. Put the project files, including `plant_model.onnx` and the unchanged `labels.json`, in a Git repository.
2. Import that repository in the Vercel dashboard.
3. Keep the framework preset as **Other** and leave the build command and output directory empty; the app is served as static files from the project root.
4. Deploy. The model and label files must be available beside `index.html` at the deployed site root.

The app loads the pinned `onnxruntime-web@1.18.0` runtime from jsDelivr and fetches the model and labels from the same origin as the app. It creates the ONNX session once and reuses it for predictions.
