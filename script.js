
const notices = [

    {
        id: 1,
        category: "important",
        label: "স্বাগতম",
        title: "OTsheet Pro-তে আপনাকে স্বাগতম",
        description:
            "আমাদের অ্যাপ ব্যবহার করার জন্য আপনাকে আন্তরিক ধন্যবাদ। OTsheet Pro তৈরি করা হয়েছে আপনার প্রতিদিনের ওভারটাইম ও বেতনের হিসাব সহজভাবে সংরক্ষণের জন্য।",

        icon: "👋",
        color: "purple",
        date: new Date().toISOString(),
        full:
            "প্রিয় ব্যবহারকারী,\n\n" +
            "OTsheet Pro-এর প্রথম Production Version-এ আপনাকে স্বাগতম।\n\n" +
            "আপনার প্রতিদিনের ওভারটাইম, উপস্থিতি ও বেতনের হিসাব সহজে সংরক্ষণ করুন।\n\n" +
            "আমাদের সঙ্গে থাকার জন্য ধন্যবাদ।"
    },

    {
        id: 2,
        category: "important",
        label: "গুরুত্বপূর্ণ",
        title: "আপনার তথ্য সঠিকভাবে সংরক্ষণ করুন",
        description:
            "প্রতিদিনের ওভারটাইম ও উপস্থিতির তথ্য সঠিকভাবে ইনপুট করুন। প্রয়োজন অনুযায়ী আপনার হিসাব যাচাই করুন।",

        icon: "📢",
        color: "orange",
        date: new Date().toISOString(),
        full:
            "প্রিয় ব্যবহারকারী,\n\n" +
            "প্রতিদিনের ওভারটাইম ও উপস্থিতির তথ্য সঠিকভাবে লিখুন।\n\n" +
            "ভুল তথ্য এড়াতে মাস শেষে আপনার হিসাব মিলিয়ে নিন।"
    },

    {
        id: 3,
        category: "update",
        label: "অ্যাপ পরিচিতি",
        title: "আপনার হিসাব, এখন আরও সহজ",
        description:
            "OTsheet Pro-তে আপনার দৈনিক ওভারটাইম ও বেতনের হিসাব গুছিয়ে রাখুন।",

        icon: "✨",
        color: "green",
        date: new Date().toISOString(),
        full:
            "OTsheet Pro-তে আপনি আপনার দৈনিক ওভারটাইম ও বেতনের হিসাব সংরক্ষণ এবং প্রয়োজন অনুযায়ী পর্যালোচনা করতে পারবেন।"
    },

    {
        id: 4,
        category: "important",
        label: "আপনার মতামত",
        title: "আপনার পরামর্শ আমাদের কাছে মূল্যবান",
        description:
            "অ্যাপ ব্যবহারে কোনো সমস্যা বা নতুন ফিচারের পরামর্শ থাকলে আমাদের জানান।",

        icon: "💬",
        color: "blue",
        date: new Date().toISOString(),
        full:
            "OTsheet Pro আরও উন্নত করতে আপনার মতামত আমাদের সাহায্য করবে।\n\n" +
            "কোনো সমস্যা, ভুল বা নতুন ফিচারের পরামর্শ থাকলে Developer-এর সঙ্গে যোগাযোগ করুন।"
    }

];

const noticeList = document.getElementById("noticeList");
const noticeCount = document.getElementById("noticeCount");
const emptyMessage = document.getElementById("emptyMessage");

const modal = document.getElementById("noticeModal");
const modalContent = document.getElementById("modalContent");

let currentCategory = "all";

// Date format
function formatDate(date) {

    return new Date(date).toLocaleDateString("bn-BD", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}

// Render notices
function renderNotices(category = "all") {

    currentCategory = category;

    let filtered = notices.filter(notice =>
        category === "all" || notice.category === category
    );

    noticeList.innerHTML = "";

    noticeCount.textContent =
        filtered.length.toLocaleString("bn-BD") + " টি";

    emptyMessage.style.display =
        filtered.length === 0 ? "block" : "none";

    filtered.forEach(notice => {

        const card = document.createElement("article");

        card.className = "notice-card";

        const color = document.createElement("div");
        color.className = `notice-color ${notice.color}`;
        color.textContent = notice.icon;

        const body = document.createElement("div");
        body.className = "notice-body";

        const label = document.createElement("span");
        label.className = "notice-label";
        label.textContent = notice.label;

        const title = document.createElement("h3");
        title.textContent = notice.title;

        const description = document.createElement("p");
        description.textContent = notice.description;

        const footer = document.createElement("div");
        footer.className = "notice-footer";

        const date = document.createElement("span");
        date.className = "notice-date";
        date.textContent = "📅 " + formatDate(notice.date);

        const readBtn = document.createElement("button");
        readBtn.className = "read-btn";
        readBtn.textContent = "বিস্তারিত দেখুন →";

        readBtn.addEventListener("click", () => {
            openNotice(notice.id);
        });

        footer.append(date, readBtn);

        body.append(label, title, description, footer);

        card.append(color, body);

        noticeList.appendChild(card);

    });

}

// Open details
function openNotice(id) {

    const notice = notices.find(item => item.id === id);

    if (!notice) return;

    modalContent.innerHTML = "";

    const icon = document.createElement("div");
    icon.className = "modal-icon";
    icon.textContent = notice.icon;

    const label = document.createElement("span");
    label.className = "notice-label";
    label.textContent = notice.label;

    const title = document.createElement("h2");
    title.textContent = notice.title;

    const date = document.createElement("p");
    date.textContent = "📅 " + formatDate(notice.date);

    const details = document.createElement("p");
    details.textContent = notice.full;

    modalContent.append(icon, label, title, date, details);

    modal.classList.add("show");

}

// Category filters
document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".category-btn")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        renderNotices(button.dataset.category);

    });

});

// Close modal
document.getElementById("closeModal")
    .addEventListener("click", () => {
        modal.classList.remove("show");
    });

modal.addEventListener("click", event => {

    if (event.target === modal) {
        modal.classList.remove("show");
    }

});

// Footer year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Initial render
renderNotices();


