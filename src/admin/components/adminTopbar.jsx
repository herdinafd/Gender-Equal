import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
} from "react";

import {
  FaBell,
  FaSearch,
  FaChevronDown,
  FaUserCircle,
  FaCog,
  FaSignOutAlt,
  FaTimes,
  FaCheckDouble,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import axios from "axios";

import "../styles/admin.css";

export default function AdminTopbar({ title }) {

  const navigate = useNavigate();

  const API = "http://localhost:5000/api";

  /* =====================================================
      STATE
  ===================================================== */

  const [user, setUser] = useState(null);
  const [notification, setNotification] = useState([]);
  const [loadingNotif, setLoadingNotif] = useState(false);
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [showSearchResult, setShowSearchResult] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [unread, setUnread] = useState(0);

  /* =====================================================
      REF
  ===================================================== */

  const notificationRef = useRef(null);
  const profileRef = useRef(null);
  const searchRef = useRef(null);

  /* =====================================================
      LOAD USER
  ===================================================== */

  useEffect(() => {

    const data = localStorage.getItem("user");

    if (data) {
      setUser(JSON.parse(data));
    }

  }, []);

  /* =====================================================
      LOAD NOTIFICATION
  ===================================================== */

  useEffect(() => {

    fetchNotification();
    const interval = setInterval(() => {
      fetchNotification();
    }, 5000);

    return () => clearInterval(interval);

  }, []);

  /* =====================================================
      FETCH NOTIFICATION
  ===================================================== */

  const fetchNotification = async () => {

    try {
      setLoadingNotif(true);
      const res = await axios.get(
        `${API}/notification`
      );

      const data = res.data || [];

      setNotification(data);
      setUnread(
        data.filter(item => !item.is_read).length
      );

    } catch (err) {
      console.log(err);
    } finally {
      setLoadingNotif(false);
    }

  };

  /* =====================================================
      MARK ALL AS READ
  ===================================================== */

  const markAllRead = async () => {

    try {
      await axios.put(
        `${API}/notification/read-all`
      );

      fetchNotification();

    } catch (err) {
      console.log(err);
    }

  };

  /* =====================================================
      SEARCH
  ===================================================== */

  const menuList = useMemo(() => [

    "Dashboard",
    "Pengguna",
    "Artikel",
    "Donasi",
    "Testimoni",
    "Program",
    "Edukasi",
    "Laporan",
    "Banner",
    "Hero",
    "Highlight",
    "CTA",
    "Footer",
    "Setting",

  ], []);

  useEffect(() => {

    if (!search.trim()) {
      setSearchResult([]);
      return;
    }

    const keyword = search.toLowerCase();

    const result = menuList.filter(menu =>
      menu.toLowerCase().includes(keyword)
    );

    setSearchResult(result);

  }, [search, menuList]);

  /* =====================================================
      CLICK OUTSIDE
  ===================================================== */

  useEffect(() => {

    const handler = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotification(false);
      }

      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setShowProfile(false);
      }

      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setShowSearchResult(false);
      }

    };

    document.addEventListener(
      "mousedown",
      handler
    );

    return () =>

      document.removeEventListener(
        "mousedown",
        handler
      );

  }, []);

  /* =====================================================
      ESC KEY
  ===================================================== */

  useEffect(() => {

    const handler = (e) => {

      if (e.key === "Escape") {
        setShowNotification(false);
        setShowProfile(false);
        setShowSearchResult(false);
      }
    };

    window.addEventListener(
      "keydown",
      handler
    );

    return () =>

      window.removeEventListener(
        "keydown",
        handler
      );

  }, []);

  /* =====================================================
      HANDLE SEARCH
  ===================================================== */

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setShowSearchResult(true);
  };

  /* =====================================================
      HANDLE MENU CLICK
  ===================================================== */

  const handleMenuClick = (menu) => {
    setSearch(menu);
    setShowSearchResult(false);
    console.log(menu);
  };

  /* =====================================================
      HANDLE PROFILE
  ===================================================== */

  const toggleProfile = () => {
    setShowProfile(!showProfile);
    setShowNotification(false);
  };

  /* =====================================================
      HANDLE NOTIFICATION
  ===================================================== */

  const toggleNotification = () => {
    setShowNotification(
      !showNotification
    );

    setShowProfile(false);
  };

  /* =====================================================
      LOGOUT
  ===================================================== */

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  /* =====================================================
      FORMAT DATE
  ===================================================== */

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleString(
      "id-ID",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };

  /* =====================================================
      JSX
      (Part 1A-2)
  ===================================================== */

  return (

    <header className="admin-topbar">

      {/* ==========================
          LEFT
      ========================== */}

      <div className="admin-topbar-left">
        <div className="topbar-title">
          <h1>
            {title || "Dashboard Admin"}
          </h1>
        </div>
      </div>

      {/* ==========================
          RIGHT
      ========================== */}

      <div className="topbar-right">

        {/* ==========================
            SEARCH
        ========================== */}

        <div
          className="topbar-search-wrapper"
          ref={searchRef}
        >

          <FaSearch className="topbar-search-icon" />

          <input
            type="text"
            value={search}
            placeholder="Cari menu, pengguna, artikel..."
            onChange={handleSearch}
            onFocus={() => setShowSearchResult(true)}
            className="topbar-search-input"
          />

          {search !== "" && (

            <button
              className="clear-search"
              onClick={() => {

                setSearch("");

                setSearchResult([]);
              }}
            >
              <FaTimes />
            </button>

          )}

          {/* ==========================
              SEARCH RESULT
          ========================== */}

          {showSearchResult && (

            <div className="topbar-search-dropdown">

              {search === "" ? (

                <div className="topbar-search-empty"> 
                  Mulai mengetik untuk mencari menu...
                </div>

              ) : searchResult.length === 0 ? (

                <div className="topbar-search-empty">
                  Tidak ada hasil ditemukan.
                </div>

              ) : (

                searchResult.map((menu, index) => (

                  <div
                    key={index}
                    className="topbar-search-item"
                    onClick={() =>
                      handleMenuClick(menu)
                    }
                  >

                    <FaSearch />
                    <span>
                      {menu}
                    </span>
                  </div>

                ))

              )}

            </div>

          )}

        </div>

        {/* ==========================
            NOTIFICATION
        ========================== */}

        <div
          className="topbar-notification-area"
          ref={notificationRef}
        >

          <button
            className="topbar-notification-button"
            onClick={toggleNotification}
          >

            <FaBell />

            {unread > 0 && (
              <span className="topbar-notification-badge">
                {unread > 99 ? "99+" : unread}
              </span>
            )}

          </button>

          {showNotification && (

            <div className="topbar-notification-dropdown">

              <div className="topbar-notification-header">

                <h4>
                  Notifikasi
                </h4>

                <button
                  className="topbar-read-all-btn"
                  onClick={markAllRead}
                >

                  <FaCheckDouble />
                  Tandai Dibaca
                </button>

              </div>

              <div className="topbar-notification-body">

                {loadingNotif ? (

                  <div className="topbar-notification-loading">
                    Memuat notifikasi...
                  </div>

                ) : notification.length === 0 ? (

                  <div className="topbar-notification-empty">
                    Tidak ada notifikasi.
                  </div>

                ) : (

                  notification.map((item) => (

                    <div
                      key={item.id}
                      className={`topbar-notification-card ${
                        item.is_read
                          ? "read"
                          : "unread"
                      }`}

                    >

                      <div className="topbar-notification-info">
                        <strong>
                          {item.title}
                        </strong>

                        <p>
                          {item.message}
                        </p>

                        <small>
                          {formatDate(
                            item.created_at
                          )}
                        </small>
                      </div>
                    </div>

                  ))

                )}

              </div>

            </div>

          )}

        </div>

        {/* ==========================
            PROFILE
        ========================== */}

        <div
          className="topbar-profile-area"
          ref={profileRef}
        >

          <div
            className="topbar-profile-box"
            onClick={toggleProfile}
          >

            <img
              src={
                user?.avatar ||
                "/assets/profile.png"
              }
              alt="avatar"
              className="topbar-profile-avatar"
            />

            <div className="topbar-profile-text">

              <h4>
                {user?.name || "Admin"}
              </h4>

              <small>
                {user?.role ||
                  "Super Admin"}
              </small>

            </div>

            <FaChevronDown />

          </div>

          {showProfile && (

            <div className="topbar-profile-dropdown">

              <div className="topbar-profile-header">

                <img
                  src={
                    user?.avatar ||
                    "/assets/profile.png"
                  }
                  alt=""
                />

                <div>

                  <h4>
                    {user?.name ||
                      "Administrator"}
                  </h4>

                  <p>
                    {user?.email ||
                      "admin@genderequal.com"}
                  </p>

                </div>

              </div>

              <button
                onClick={() =>
                  navigate("/admin/profile")
                }
              >
                <FaUserCircle />
                Profil Saya
              </button>

              <button
                onClick={() =>
                  navigate("/admin/settings")
                }
              >

                <FaCog />
                Pengaturan Akun
              </button>

              <hr />

              <button
                className="logout-button"
                onClick={handleLogout}
              >

                <FaSignOutAlt />
                Logout
              </button>

            </div>

          )}

        </div>

      </div>

    </header>

);
}