const parents = [
    {
        id: 1,
        name: "مریم احمدی",
        nationalCode: "0012345678",
        children: [
            {
                studentCode: "1405001",
                name: "آرین محمدی",
                grade: "پایه هشتم",
                className: "کلاس ۸/۲"
            }
        ]
    },
    {
        id: 2,
        name: "زهرا رضایی",
        nationalCode: "0023456789",
        children: [
            {
                studentCode: "1405002",
                name: "سارا رضایی",
                grade: "پایه هفتم",
                className: "کلاس ۷/۱"
            }
        ]
    }
];

document.addEventListener("DOMContentLoaded", function () {
    const currentPage = window.location.pathname;
    const isLoginPage = currentPage.endsWith("login.html");

    const parentId = sessionStorage.getItem("parentId");

    const loggedParent = parents.find(function (parent) {
        return String(parent.id) === parentId;
    });

    if (!isLoginPage && !loggedParent) {
        window.location.href = "login.html";
        return;
    }

    if (isLoginPage && loggedParent) {
        window.location.href = "dashboard.html";
        return;
    }

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const nationalCode = document.getElementById("nationalCode").value.trim();
            const studentCode = document.getElementById("studentCode").value.trim();
            const message = document.getElementById("loginMessage");

            const parent = parents.find(function (item) {
                return item.nationalCode === nationalCode &&
                    item.children.some(function (child) {
                        return child.studentCode === studentCode;
                    });
            });

            if (!parent) {
                message.textContent = "شماره ملی یا کد دانش‌آموزی اشتباه است.";
                message.style.color = "red";
                return;
            }

            const selectedChild = parent.children.find(function (child) {
                return child.studentCode === studentCode;
            });

            sessionStorage.setItem("parentId", parent.id);
            sessionStorage.setItem("selectedChild", JSON.stringify(selectedChild));

            window.location.href = "dashboard.html";
        });
    }

    if (!loggedParent) {
        return;
    }

    const selectedChild = JSON.parse(
        sessionStorage.getItem("selectedChild") || "null"
    );

    const validChild = loggedParent.children.find(function (child) {
        return selectedChild &&
            child.studentCode === selectedChild.studentCode;
    });

    if (!validChild) {
        sessionStorage.clear();
        window.location.href = "login.html";
        return;
    }

    const elements = {
        parentName: loggedParent.name,
        studentName: validChild.name,
        studentNameDetails: validChild.name,
        studentGrade: validChild.grade,
        studentGradeDetails: validChild.grade,
        studentClass: validChild.className,
        studentClassDetails: validChild.className,
        studentCode: validChild.studentCode,
        studentCodeDetails: validChild.studentCode
    };

    Object.keys(elements).forEach(function (id) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = elements[id];
        }
    });

    const logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {

            alert("دکمه خروج کلیک شد");

            sessionStorage.removeItem("parentId");
            sessionStorage.removeItem("selectedChild");

            window.location.href = "login.html";
        });
    }
});

