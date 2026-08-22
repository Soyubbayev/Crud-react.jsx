import { useEffect, useState } from "react";

const App = () => {
  const API = "http://localhost:3000/Users";

  const [users, setUsers] = useState([]);
  const [img, setImg] = useState("");
  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [telRaqam, setTelRaqam] = useState("");
  const [numbers, setNumbers] = useState("");
  const [date, setDate] = useState("");
  const [editId, setEditId] = useState(null);

  async function getUsers() {
    const res = await fetch(API);
    const data = await res.json();
    setUsers(data);
  }

  async function saveUser() {
    if (
      img === "" ||
      title === "" ||
      email === "" ||
      telRaqam === "" ||
      numbers === "" ||
      date === ""
    ) {
      alert("Barcha maydonlarni to'ldiring");
      return;
    }

    const user = {
      img,
      title,
      email,
      telRaqam,
      numbers,
      date,
    };

    if (editId === null) {
      await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });
    } else {
      await fetch(`${API}/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: editId,
          ...user,
        }),
      });

      setEditId(null);
    }

    clearInputs();
    getUsers();
  }

  async function deleteUser(id) {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    getUsers();
  }

  async function editUser(id) {
    const res = await fetch(`${API}/${id}`);
    const user = await res.json();

    setImg(user.img);
    setTitle(user.title);
    setEmail(user.email);
    setTelRaqam(user.telRaqam);
    setNumbers(user.numbers);
    setDate(user.date);
    setEditId(id);
  }

  function clearInputs() {
    setImg("");
    setTitle("");
    setEmail("");
    setTelRaqam("");
    setNumbers("");
    setDate("");
  }

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="min-h-screen bg-white p-5">
      <div className="mx-auto mb-12 w-full max-w-[560px] rounded-[20px] bg-[#f1e9df] p-6">
        <h1 className="mb-6 text-center text-3xl font-bold">Add users</h1>

        <div className="space-y-3.5">
          <input
            type="text"
            placeholder="Image link"
            value={img}
            onChange={(e) => setImg(e.target.value)}
            className="h-[52px] w-full rounded-full border border-yellow-400 bg-transparent px-8 text-lg outline-none placeholder:text-gray-300"
          />

          <input
            type="text"
            placeholder="Firstname"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="h-[52px] w-full rounded-full border border-yellow-400 bg-transparent px-8 text-lg outline-none placeholder:text-gray-300"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-[52px] w-full rounded-full border border-yellow-400 bg-transparent px-8 text-lg outline-none placeholder:text-gray-300"
          />

          <input
            type="text"
            placeholder="Phone number"
            value={telRaqam}
            onChange={(e) => setTelRaqam(e.target.value)}
            className="h-[52px] w-full rounded-full border border-yellow-400 bg-transparent px-8 text-lg outline-none placeholder:text-gray-300"
          />

          <input
            type="number"
            placeholder="Enroll Number"
            value={numbers}
            onChange={(e) => setNumbers(e.target.value)}
            className="h-[52px] w-full rounded-full border border-yellow-400 bg-transparent px-8 text-lg outline-none placeholder:text-gray-300"
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-[52px] w-full rounded-full border border-yellow-400 bg-transparent px-8 text-lg text-gray-400 outline-none"
          />

          <button
            onClick={saveUser}
            className="mt-2 h-[52px] w-full rounded-full bg-[#ffd338] text-xl font-medium text-black"
          >
            {editId === null ? "Submit" : "Save"}
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {users.map((user) => (
          <div key={user.id} className="overflow-hidden rounded-2xl bg-white">
            <img
              src={user.img}
              alt={user.title}
              className="h-60 w-full object-cover"
            />

            <div className="p-5">
              <h2 className="mb-3 text-2xl font-bold">{user.title}</h2>

              <p className="mb-2 break-all text-gray-600">
                <span className="mr-1 font-semibold text-black">Email:</span>
                {user.email}
              </p>

              <p className="mb-2 text-gray-600">
                <span className="mr-1 font-semibold text-black">Phone:</span>
                {user.telRaqam}
              </p>

              <p className="mb-2 text-gray-600">
                <span className="mr-1 font-semibold text-black">Enroll:</span>
                {user.numbers}
              </p>

              <p className="mb-5 text-gray-600">
                <span className="mr-1 font-semibold text-black">Date:</span>
                {user.date}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => editUser(user.id)}
                  className="flex-1 rounded-full bg-yellow-400 px-4 py-2 font-semibold text-black"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteUser(user.id)}
                  className="flex-1 rounded-full bg-red-500 px-4 py-2 font-semibold text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;