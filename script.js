// ===== Script.js پایه برای سایت مینیمال و دارک =====

// وقتی DOM کامل بارگذاری شد
document.addEventListener("DOMContentLoaded", () => {

  // ===== فعال کردن لینک‌های nav برای اسکرول نرم (اگر صفحه بلند شد) =====
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      // اگر لینک همان صفحه بود، از اسکرول نرم استفاده شود
      if (link.getAttribute("href").startsWith("#")) {
        e.preventDefault();
        const targetId = link.getAttribute("href").substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  // ===== افکت hover ساده برای کارت‌ها (Projects) =====
  const cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-5px)";
      card.style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)";
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
      card.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
    });
  });

  // ===== سایر قابلیت‌ها (در آینده می‌توان اضافه کرد) =====
  // مثال: فرم تماس، مود تاریک/روشن، انیمیشن‌ها و ...
});
