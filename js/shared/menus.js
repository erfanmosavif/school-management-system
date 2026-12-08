
/**
 * Shared navigation menus
 * School Management System
 */

window.SchoolMenus = {
    admin: [
        { title: "داشبورد", icon: "layout-dashboard", url: "dashboard.html" },
        { title: "دانش‌آموزان", icon: "users", url: "students.html" },
        { title: "معلمان", icon: "graduation-cap", url: "teachers.html" },
        { title: "کلاس‌ها", icon: "school", url: "classes.html" },
        { title: "برنامه درسی", icon: "book-open", url: "curriculum.html" },
        { title: "اطلاعیه‌ها", icon: "bell", url: "announcements.html" },
        { title: "پروفایل مدرسه", icon: "building-2", url: "school-profile.html" },

        // بازگشت به صفحه انتخاب پنل‌ها
        { title: "بازگشت به صفحه اصلی", icon: "house", url: "../../index.html" }
    ],

    student: [
        { title: "داشبورد", icon: "layout-dashboard", url: "dashboard.html" },
        { title: "پروفایل من", icon: "user", url: "profile.html" },
        { title: "نمرات من", icon: "chart-no-axes-column", url: "grades.html" },
        { title: "برنامه هفتگی", icon: "calendar-days", url: "timetable.html" },
        { title: "تکالیف", icon: "notebook-pen", url: "assignments.html" },
        { title: "حضور و غیاب", icon: "clipboard-check", url: "attendance.html" },
        { title: "امتحانات", icon: "file-text", url: "exams.html" },
        { title: "اطلاعیه‌ها", icon: "bell", url: "announcements.html" }
    ],

    parent: [
        { title: "داشبورد", icon: "layout-dashboard", url: "dashboard.html" },
        { title: "اطلاعات فرزند", icon: "user-round", url: "child.html" },
        { title: "نمرات فرزند", icon: "chart-no-axes-column", url: "grades.html" },
        { title: "برنامه هفتگی", icon: "calendar-days", url: "timetable.html" },
        { title: "تکالیف", icon: "notebook-pen", url: "assignments.html" },
        { title: "حضور و غیاب", icon: "clipboard-check", url: "attendance.html" },
        { title: "امتحانات", icon: "file-text", url: "exams.html" },
        { title: "اطلاعیه‌ها", icon: "bell", url: "announcements.html" },
        { title: "ارتباط با مدرسه", icon: "message-circle", url: "contact.html" }
    ]
};
