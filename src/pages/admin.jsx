useEffect(() => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!token) {
    window.location.href = "/login";
  }

  if (user?.role !== "admin") {
    alert("Akses ditolak!");
    window.location.href = "/dashboard";
  }
}, []);