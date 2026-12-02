import React from "react";

export const Post = ({
  title,
  content,
  user,
  id,
  deletePost,
  editPost,
  created_at,
}) => {
  const date = new Date(created_at).toLocaleDateString("ja-JP");

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div className="d-flex align-items-center gap-2">
            <div
              className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
              style={{ width: "36px", height: "36px" }}
            >
              {user.charAt(0)}
            </div>
            <strong>{user}</strong>
          </div>
          <div className="text-end">
            <small className="text-muted d-block">投稿 #{id}</small>
            <small className="text-muted">{date}</small>
          </div>
        </div>

        <h5 className="card-title fw-bold mb-3">{title}</h5>
        <p className="card-text text-break mb-4">{content}</p>

        <div className="d-flex justify-content-end gap-2">
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={editPost}
          >
            編集
          </button>

          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => {
              if (window.confirm("削除しますか?")) deletePost(id);
            }}
          >
            削除
          </button>
        </div>
      </div>
    </div>
  );
};
