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

        const svgIcon = (body, size = 22) =>
            `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;margin:0 auto">${body}</svg>`;

        const icons = {
            "layout-dashboard": svgIcon('<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>'),
            "users": svgIcon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
            "graduation-cap": svgIcon('<path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'),
            "school": svgIcon('<path d="M14 22v-4a2 2 0 1 0-4 0v4"/><path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2"/><path d="M18 5v17"/><path d="m4 6 8-4 8 4"/><path d="M6 5v17"/><circle cx="12" cy="9" r="2"/>'),
            "book-open": svgIcon('<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>'),
            "bell": svgIcon('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>'),
            "building-2": svgIcon('<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>'),
            "user": svgIcon('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
            "chart-no-axes-column": svgIcon('<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'),
            "calendar-days": svgIcon('<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>'),
            "notebook-pen": svgIcon('<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>'),
            "clipboard-check": svgIcon('<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'),
            "file-text": svgIcon('<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/>'),
            "user-round": svgIcon('<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>'),
            "message-circle": svgIcon('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>')
        };

        const headerIcons = {
            menu: svgIcon('<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>', 20),
            bell: svgIcon('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>', 20),
            moon: svgIcon('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>', 20)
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
                ${headerIcons.menu}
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
                    ${headerIcons.bell}
                </button>

                <button
                    class="school-header-button"
                    type="button"
                    aria-label="تغییر حالت نمایش"
                >
                    ${headerIcons.moon}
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