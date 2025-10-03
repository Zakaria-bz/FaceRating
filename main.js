// Splash Screen
setTimeout(() => {
  document.getElementById("splash").style.display = "none";
}, 2500);

// تسجيل الدخول (محاكاة اختيار الحسابات)
const loginPage = document.getElementById("loginPage");
const app = document.getElementById("app");
document.getElementById("googleBtn").addEventListener("click", () => {
  let account = prompt(
    "اختر حساب Google:\n1. user1@gmail.com\n2. user2@gmail.com"
  );
  if (account) {
    loginPage.classList.add("hidden");
    app.classList.remove("hidden");
  }
});
document.getElementById("facebookBtn").addEventListener("click", () => {
  let account = prompt("اختر حساب Facebook:\n1. user1@fb.com\n2. user2@fb.com");
  if (account) {
    loginPage.classList.add("hidden");
    app.classList.remove("hidden");
  }
});

// الشريط الجانبي toggle
const toggleSidebar = document.getElementById("toggleSidebar");
const sidebar = document.getElementById("sidebar");
toggleSidebar.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

// الفورم
const inputImage = document.getElementById("inputImage");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const age = document.getElementById("age");
const saveBtn = document.getElementById("button-save");
const resetBtn = document.getElementById("button-reset");
const posts = document.getElementById("posts");

saveBtn.addEventListener("click", () => {
  const file = inputImage.files[0];
  const fName = firstName.value.trim();
  const lName = lastName.value.trim();
  const userAge = age.value;

  if (!file || !fName || !lName || !userAge) {
    alert("⚠️ يرجى ملء جميع الحقول!");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const postDiv = document.createElement("div");
    postDiv.classList.add("post");

    postDiv.innerHTML = `
      <img src="${e.target.result}" alt="Uploaded Image" />
      <button class="show-info">📂 اعرض المعلومات</button>
      <div class="info">
        <p><b>👤 Name:</b> ${fName} ${lName}</p>
        <p><b>🎂 Age:</b> ${userAge}</p>
      </div>
    `;

    const showBtn = postDiv.querySelector(".show-info");
    const infoDiv = postDiv.querySelector(".info");
    showBtn.addEventListener("click", () => {
      infoDiv.style.display =
        infoDiv.style.display === "none" ? "block" : "none";
    });

    posts.appendChild(postDiv);
  };
  reader.readAsDataURL(file);
});

resetBtn.addEventListener("click", () => {
  inputImage.value = "";
  firstName.value = "";
  lastName.value = "";
  age.value = "";
});

// حسابات وهمية للتجربة
const googleAccounts = [
  {
    name: "Zakaria Bziou",
    email: "zakaria@gmail.com",
    avatar: "https://i.pravatar.cc/50?u=1",
  },
  {
    name: "Adam Ali",
    email: "adam@gmail.com",
    avatar: "https://i.pravatar.cc/50?u=2",
  },
];
const facebookAccounts = [
  {
    name: "Zakaria Bziou",
    email: "zak.fb@mail.com",
    avatar: "https://i.pravatar.cc/50?u=3",
  },
  {
    name: "Khalid Messaoud",
    email: "khalid.fb@mail.com",
    avatar: "https://i.pravatar.cc/50?u=4",
  },
];

// فتح المودال عند الضغط على Google/Facebook
document.getElementById("googleBtn").addEventListener("click", () => {
  openModal(googleAccounts);
});
document.getElementById("facebookBtn").addEventListener("click", () => {
  openModal(facebookAccounts);
});

function openModal(accounts) {
  accountsDiv.innerHTML = "";
  accounts.forEach((acc) => {
    const div = document.createElement("div");
    div.classList.add("account");
    div.innerHTML = `
      <img src="${acc.avatar}" />
      <div>
        <strong>${acc.name}</strong><br>
        <small>${acc.email}</small>
      </div>
    `;
    div.addEventListener("click", () => {
      // دخول المستخدم
      loginPage.classList.add("hidden");
      modal.classList.add("hidden");
      app.classList.remove("hidden");
      console.log("تم تسجيل الدخول: ", acc);
    });
    accountsDiv.appendChild(div);
  });
  modal.classList.remove("hidden");
}
