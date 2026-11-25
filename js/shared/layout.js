
/**
 * School Management System
 * Shared Layout - Sidebar + Header
 * RTL Persian Interface
 */

(() => {
    "use strict";

    function initializeLayout() {
        const role = document.body.dataset.role || "admin";
        const currentPage = document.body.dataset.page ||
            location.pathname.split("/").pop().replace(".html", "") ||
            "dashboard";

        const menus = window.SchoolMenus;

        if (!menus || !menus[role]) {
            console.error("SchoolMenus is not loaded or role is invalid.");
            return;
        }

        const menuItems = menus[role];

        const icons = {
            "layout-dashboard": "▦",
            "users": "♟",
            "graduation-cap": "🎓",
            "school": "▤",
            "book-open": "▣",
            "bell": "♢",
            "building-2": "▥",
            "user": "♙",
            "chart-no-axes-column": "▥",
            "calendar-days": "▦",
            "notebook-pen": "✎",
            "clipboard-check": "☑",
            "file-text": "▤",
            "user-round": "♙",
            "message-circle": "✉"
        };

        const style = document.createElement("style");

        style.textContent = `
            * {
                box-sizing: border-box;
            }

            body {
                margin: 0;
                direction: rtl;
                background: #EFE8DD;
                color: #303841;
                font-family: Vazirmatn, sans-serif;
            }

            .school-layout {
                min-height: 100vh;
                display: flex;
                direction: rtl;
            }

            /* SIDEBAR */

            .school-sidebar {
                width: 230px;
                min-width: 230px;
                min-height: 100vh;
                background: linear-gradient(180deg, #142F40, #0D2939);
                color: white;
                padding: 22px 14px;
                display: flex;
                flex-direction: column;
                position: fixed;
                top: 0;
                right: 0;
                bottom: 0;
                z-index: 1000;
                overflow-y: auto;
            }

            /* LOGO */

            .school-logo {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 8px 2px 24px;
                border-bottom: 1px solid rgba(255,255,255,.15);
                margin-bottom: 22px;
                width: 100%;
            }

            .school-logo-image {
                width: 46px;
                height: 46px;
                min-width: 46px;
                flex-shrink: 0;
                object-fit: cover;
                object-position: center;
                border-radius: 13px;
                background: white;
                box-shadow: 0 5px 15px rgba(0,0,0,.18);
            }

            .school-logo > div {
                flex: 1;
                min-width: 0;
            }

            .school-logo-title {
                font-size: 10.5px;
                font-weight: 800;
                color: #FFFFFF;
                white-space: nowrap;
                line-height: 1.9;
            }

            .school-logo-subtitle {
                font-size: 7px;
                opacity: .75;
                margin-top: 4px;
                direction: ltr;
                text-align: right;
                white-space: nowrap;
            }

            /* MENU */

            .school-menu {
                display: flex;
                flex-direction: column;
                gap: 9px;
            }

            .school-menu a {
                min-height: 48px;
                padding: 10px 12px;
                display: flex;
                align-items: center;
                gap: 12px;
                color: #F5F5F5;
                text-decoration: none;
                border-radius: 12px;
                font-size: 13px;
                font-weight: 600;
                transition: .2s ease;
            }

            .school-menu a:hover {
                background: rgba(255,255,255,.12);
            }

            .school-menu a.active {
                background: #FF5722;
                color: white;
                box-shadow: 0 5px 15px rgba(255,87,34,.2);
            }

            .school-menu-icon {
                width: 25px;
                text-align: center;
                font-size: 21px;
            }

            /* SIDEBAR FOOTER */

            .school-sidebar-footer {
                margin-top: auto;
                padding: 24px 8px 18px;
                border-top: 1px solid rgba(255,255,255,.15);
                text-align: center;
                font-size: 12px;
                position: relative;
                overflow: hidden;
                min-height: 90px;
            }

            .school-sidebar-footer::after {
                content: "";
                position: absolute;
                width: 180px;
                height: 55px;
                bottom: -35px;
                right: -25px;
                background: #76ABAE;
                border-radius: 50% 50% 0 0;
                box-shadow: 25px -8px 0 #FF5722;
                opacity: .9;
            }

            /* MAIN AREA */

            .school-main-area {
                width: calc(100% - 230px);
                margin-right: 230px;
                min-height: 100vh;
            }

            /* HEADER */

            .school-header {
                min-height: 78px;
                padding: 14px 28px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 20px;
                background: rgba(255,255,255,.35);
                border-bottom: 1px solid rgba(48,56,65,.06);
            }

            .school-search {
                width: min(420px, 50%);
                border: 1px solid rgba(48,56,65,.1);
                background: rgba(255,255,255,.55);
                border-radius: 30px;
                padding: 12px 18px;
                outline: none;
                font: inherit;
                font-size: 13px;
            }

            .school-header-actions {
                display: flex;
                align-items: center;
                gap: 14px;
            }

            .school-header-button {
                border: none;
                width: 42px;
                height: 42px;
                border-radius: 50%;
                background: rgba(255,255,255,.7);
                color: #303841;
                font-size: 19px;
                cursor: pointer;
            }

            .school-date {
                font-size: 12px;
                font-weight: 700;
                white-space: nowrap;
            }

            /* PAGE CONTENT */

            .school-page-content {
                padding: 24px;
            }

            /* MOBILE */

            .school-mobile-toggle {
                display: none;
                border: none;
                border-radius: 10px;
                padding: 10px 13px;
                background: #303841;
                color: white;
                cursor: pointer;
            }

            @media (max-width: 900px) {
                .school-sidebar {
                    transform: translateX(100%);
                    transition: transform .25s ease;
                }

                .school-sidebar.open {
                    transform: translateX(0);
                }

                .school-main-area {
                    width: 100%;
                    margin-right: 0;
                }

                .school-mobile-toggle {
                    display: block;
                }

                .school-header {
                    padding: 12px 16px;
                    flex-wrap: wrap;
                }

                .school-search {
                    width: 100%;
                    order: 3;
                    max-width: none;
                }

                .school-page-content {
                    padding: 16px;
                }
            }
        `;

        document.head.appendChild(style);

        const root = document.createElement("div");
        root.className = "school-layout";

        const sidebar = document.createElement("aside");
        sidebar.className = "school-sidebar";

        /* LOGO HTML */

        const logo = `
            <div class="school-logo">
                <img
                    src="../../assets/images/Modern School Dashboard Banner.png"
                    alt="لوگوی سامانه مدیریت مدرسه"
                    class="school-logo-image"
                >

                <div>
                    <div class="school-logo-title">
                        سامانه مدیریت مدرسه
                    </div>

                    <div class="school-logo-subtitle">
                        School Management System
                    </div>
                </div>
            </div>
        `;

        /* MENU HTML */

        const menuHTML = menuItems.map(item => {
            const active = item.url.replace(".html", "") === currentPage;

            return `
                <a href="${item.url}" class="${active ? "active" : ""}">
                    <span class="school-menu-icon">
                        ${icons[item.icon] || "•"}
                    </span>

                    <span>${item.title}</span>
                </a>
            `;
        }).join("");

        sidebar.innerHTML = `
            ${logo}

            <nav class="school-menu">
                ${menuHTML}
            </nav>

            <div class="school-sidebar-footer">
                آموزش، راهنما و پشتیبانی
            </div>
        `;

        /* MAIN */

        const main = document.createElement("div");
        main.className = "school-main-area";

        /* HEADER */

        const header = document.createElement("header");
        header.className = "school-header";

        const date = new Intl.DateTimeFormat("fa-IR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(new Date());

        header.innerHTML = `
            <button class="school-mobile-toggle" type="button">
                ☰
            </button>

            <input
                class="school-search"
                type="search"
                placeholder="جست‌وجو در سامانه..."
                aria-label="جست‌وجو"
            >

            <div class="school-header-actions">
                <span class="school-date">${date}</span>

                <button
                    class="school-header-button"
                    type="button"
                    aria-label="اعلان‌ها"
                >
                    ♧
                </button>

                <button
                    class="school-header-button"
                    type="button"
                    aria-label="تغییر حالت نمایش"
                >
                    ☾
                </button>
            </div>
        `;

        /* PAGE CONTENT */

        const content = document.createElement("main");
        content.className = "school-page-content";

        // Move existing page content into the shared layout.
        while (document.body.firstChild) {
            const child = document.body.firstChild;

            if (child.tagName === "SCRIPT") {
                document.body.removeChild(child);
            } else {
                content.appendChild(child);
            }
        }

        main.appendChild(header);
        main.appendChild(content);

        root.appendChild(sidebar);
        root.appendChild(main);

        document.body.appendChild(root);

        /* MOBILE MENU */

        const toggle = header.querySelector(".school-mobile-toggle");

        toggle.addEventListener("click", () => {
            sidebar.classList.toggle("open");
        });

        document.addEventListener("click", event => {
            if (
                window.innerWidth <= 900 &&
                sidebar.classList.contains("open") &&
                !sidebar.contains(event.target) &&
                !toggle.contains(event.target)
            ) {
                sidebar.classList.remove("open");
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeLayout);
    } else {
        initializeLayout();
    }
})();
