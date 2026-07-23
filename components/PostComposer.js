import { useState } from "react";

function PostComposer() {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [platform, setPlatform] = useState("Twitter");
  const [file, setFile] = useState(null);

  const limits = {
    Twitter: 280,
    Instagram: 2200,
    Facebook: 63206,
  };

  const isValid = text.length <= limits[platform];

  const handleFile = (e) => {
    const selected = e.target.files[0];

    if (selected) {
      setFile(URL.createObjectURL(selected));
    }
  };

  return (
    <div>

      <h2>Create New Post</h2>

      <label>Post Title</label>

      <input
        type="text"
        placeholder="Enter post title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <label>Select Platform</label>

      <select
        value={platform}
        onChange={(e) => setPlatform(e.target.value)}
      >
        <option>Twitter</option>
        <option>Instagram</option>
        <option>Facebook</option>
      </select>

      <br /><br />

      <label>Post Description</label>

      <textarea
        rows="6"
        placeholder="Write something amazing..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="counter">
        <span>{text.length} / {limits[platform]}</span>

        <div className="progress">
          <div
            className="fill"
            style={{
              width: `${(text.length / limits[platform]) * 100}%`
            }}
          ></div>
        </div>
      </div>

      {!isValid && (
        <p className="error">
          Character limit exceeded!
        </p>
      )}

      <label>Upload Image</label>

      <input
        type="file"
        accept="image/*"
        onChange={handleFile}
      />

      <br /><br />

      {file && (
        <div>

          <h3>Preview</h3>

          <img
            src={file}
            alt="preview"
            className="preview"
          />

        </div>
      )}

      <br />

      <button disabled={!isValid}>
        Publish Post
      </button>

    </div>
  );
}

export default PostComposer;