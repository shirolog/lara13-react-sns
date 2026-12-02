import { useEffect, useState } from "react";
import "./App.css";
import { Post } from "./components/Post";

function App() {
  const [posts, setPosts] = useState([]);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/posts")
      .then((res) => {
        if (!res.ok) {
          throw new Error("投稿の取得に失敗しました。");
        }
        return res.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  function searchPosts() {
    setLoading(true);
    fetch(`http://127.0.0.1:8000/api/posts?keyword=${keyword}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("検索に失敗しました");
        }
        return res.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }

  function clearSearch() {
    setKeyword("");
    setLoading(true);
    fetch("http://127.0.0.1:8000/api/posts")
      .then((res) => {
        if (!res.ok) {
          throw new Error("投稿の獲得に失敗しました。");
        }
        return res.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        console.log(error);
      });
  }

  function addButton() {
    if (!title.trim()) {
      setMessage("タイトルを入力して下さい");
      return;
    }

    if (!content.trim()) {
      setMessage("投稿内容を入力して下さい");
      return;
    }

    setMessage("");

    fetch("http://127.0.0.1:8000/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        title: title,
        content: content,
        user: "太郎",
      }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("投稿に失敗しました");
        }
        return res.json();
      })
      .then((data) => {
        const newSetPosts = [data.post, ...posts];
        setSuccessMessage("投稿しました!");
        setPosts(newSetPosts);
        setTitle("");
        setContent("");
      });
  }

  function deletePost(id) {
    fetch(`http://127.0.0.1:8000/api/posts/${id}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("削除に失敗しました");
        }

        const newSetPosts = posts.filter((post) => post.id !== id);

        setPosts(newSetPosts);
        setSuccessMessage("投稿を削除しました！");
      })
      .catch((error) => {
        console.error(error);
      });
  }

  function editPost(post) {
    setEditId(post.id);

    setTitle(post.title);
    setContent(post.content);
  }

  function cancelEdit() {
    setTitle("");
    setContent("");
    setEditId(null);
    setMessage("");
  }

  function updateButton(editId) {
    if (!title.trim()) {
      setMessage("タイトルを入力して下さい");
      return;
    }

    if (!content.trim()) {
      setMessage("投稿内容を入力して下さい");
      return;
    }

    setMessage("");

    fetch(`http://127.0.0.1:8000/api/posts/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        title: title,
        content: content,
        user: "太郎",
      }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("更新に失敗しました");
        }
        return res.json();
      })
      .then((data) => {
        const newSetPosts = posts.map((post) => {
          if (post.id === editId) {
            return data.post;
          }
          return post;
        });
        setPosts(newSetPosts);
        setSuccessMessage("更新しました！");
        setTitle("");
        setContent("");
        setEditId(null);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  return (
    <>
      <div className="container mt-5 mb-3">
        <div className="card shadow-sm">
          <div className="card-body">
            <h1 className="mb-3">投稿フォーム</h1>
            {message && (
              <div className="alert alert-danger py-2">{message}</div>
            )}

            {successMessage && (
              <div
                className="alert alert-success py-2 d-flex justify-content-between align-items-center"
                role="alert"
              >
                {successMessage}
                <button
                  type="button"
                  className="btn-close"
                  aria-label="閉じる"
                  onClick={() => setSuccessMessage("")}
                ></button>
              </div>
            )}
            <input
              type="text"
              placeholder="タイトル"
              className="form-control mb-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              className="form-control mb-2"
              placeholder="投稿内容"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            ></textarea>
            {editId === null ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={addButton}
              >
                投稿する
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="btn btn-primary me-2"
                  onClick={() => updateButton(editId)}
                >
                  更新する
                </button>

                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={cancelEdit}
                >
                  キャンセル
                </button>
              </>
            )}

            <div className="mt-3">
              <form
                className="input-group"
                onSubmit={(e) => {
                  e.preventDefault();
                  searchPosts();
                }}
              >
                <input
                  type="text"
                  className="form-control"
                  placeholder="投稿を検索"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
                <button type="submit" className="btn btn-primary">
                  検索
                </button>

                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={clearSearch}
                >
                  クリア
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-4 mb-5">
        <h2>投稿一覧</h2>
        {loading ? (
          <p>読み込み中...</p>
        ) : posts.length === 0 ? (
          <p>該当する投稿はありません。</p>
        ) : (
          posts.map((post) => (
            <Post
              key={post.id}
              title={post.title}
              content={post.content}
              user={post.user}
              id={post.id}
              deletePost={() => deletePost(post.id)}
              editPost={() => editPost(post)}
              created_at={post.created_at}
            />
          ))
        )}
      </div>
    </>
  );
}

export default App;
