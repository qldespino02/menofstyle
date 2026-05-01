(function () {
  const USERS_KEY = "mos_users";
  const CURRENT_USER_KEY = "mos_current_user";

  function readUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function setCurrentUser(user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({
      fullName: user.fullName,
      email: user.email
    }));
  }

  function showStatus(el, message, isError) {
    if (!el) {
      return;
    }

    el.textContent = message;
    el.classList.toggle("error", !!isError);
    el.classList.toggle("ok", !isError && !!message);
  }

  function redirectWithTransition(url) {
    document.body.classList.add("page-leave");
    window.setTimeout(() => {
      window.location.href = url;
    }, 230);
  }

  function onSignUp() {
    const form = document.querySelector("#signUpForm");
    if (!form) {
      return;
    }

    const status = document.querySelector("#signUpStatus");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const fullName = form.fullName.value.trim();
      const email = form.email.value.trim().toLowerCase();
      const password = form.password.value;
      const confirmPassword = form.confirmPassword.value;

      if (!fullName || !email || !password || !confirmPassword) {
        showStatus(status, "Please fill all required fields.", true);
        return;
      }

      if (password.length < 6) {
        showStatus(status, "Password must be at least 6 characters.", true);
        return;
      }

      if (password !== confirmPassword) {
        showStatus(status, "Passwords do not match.", true);
        return;
      }

      const users = readUsers();
      const exists = users.some((user) => user.email === email);

      if (exists) {
        showStatus(status, "Email already registered. Please sign in.", true);
        return;
      }

      const newUser = {
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        fullName,
        email,
        password,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      writeUsers(users);
      setCurrentUser(newUser);
      showStatus(status, "Account created. Redirecting...", false);

      redirectWithTransition("../user/Home.html");
    });
  }

  function onSignIn() {
    const form = document.querySelector("#signInForm");
    if (!form) {
      return;
    }

    const status = document.querySelector("#signInStatus");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const email = form.email.value.trim().toLowerCase();
      const password = form.password.value;

      const users = readUsers();
      const user = users.find((item) => item.email === email && item.password === password);

      if (!user) {
        showStatus(status, "Invalid email or password.", true);
        return;
      }

      setCurrentUser(user);
      showStatus(status, "Sign in successful. Redirecting...", false);
      redirectWithTransition("../user/Home.html");
    });
  }

  function onSuccessPage() {
    const nameEl = document.querySelector("#successUser");
    if (!nameEl) {
      return;
    }

    try {
      const raw = localStorage.getItem(CURRENT_USER_KEY);
      const user = raw ? JSON.parse(raw) : null;
      nameEl.textContent = user && user.fullName ? user.fullName : "User";
    } catch {
      nameEl.textContent = "User";
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    onSignUp();
    onSignIn();
    onSuccessPage();
  });
})();
