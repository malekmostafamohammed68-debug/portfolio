document.addEventListener('DOMContentLoaded', () => {
    
    // ================= 1. نظام كتابة الإمضاء التلقائي =================
    const nameText = "Malek Mostafa";
    const signatureElement = document.getElementById('signature');
    const cursorElement = document.querySelector('.cursor');
    let charIndex = 0;

    function typeSignature() {
        if (charIndex < nameText.length) {
            signatureElement.innerHTML += nameText.charAt(charIndex);
            charIndex++;
            setTimeout(typeSignature, 140); // سرعة الكتابة بالملي ثانية
        } else {
            // تلاشي المؤشر الحركي بعد الاكتمال
            setTimeout(() => {
                cursorElement.style.opacity = '0';
                cursorElement.style.animation = 'none';
            }, 1000);
        }
    }
    // تفعيل التأثير فور تحميل بنية الصفحة
    typeSignature();


    // ================= 2. زر التبديل بين الوضع المظلم والفاتح =================
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeBtn.querySelector('i');

    // تذكر اختيار المستخدم من الذاكرة المحلية لجعل التجربة واقعية ومستمرة
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    }

    themeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('portfolio-theme', 'dark');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('portfolio-theme', 'light');
        }
    });


    // ================= 3. أنيميشن ظهور العناصر عند النزول (Intersection Observer) =================
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // تشغيل الحركة لمرة واحدة لسرعة الأداء
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));


    // ================= 4. الـمخ الذكي للزر العائم العكسي (Smart Scroll) =================
    const smartScrollBtn = document.getElementById('smart-scroll');

    window.addEventListener('scroll', () => {
        // حساب المساحة الإجمالية المتاحة للتمرير بالموقع
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const currentProgress = window.scrollY;

        // إذا كان المستخدم في النصف العلوي، السهم يتجه لأسفل ليأخذه للنهاية
        if (currentProgress < totalHeight / 2) {
            smartScrollBtn.classList.add('scroll-down');
        } else {
            // إذا تجاوز المنتصف، السهم يدور ويرتفع لأعلى ليأخذه للبداية
            smartScrollBtn.classList.remove('scroll-down');
        }
    });

    smartScrollBtn.addEventListener('click', () => {
        const totalHeight = document.documentElement.scrollHeight;
        const currentProgress = window.scrollY;
        const triggerPoint = (document.documentElement.scrollHeight - window.innerHeight) / 2;

        if (currentProgress < triggerPoint) {
            // توجيه ذكي لأسفل الصفحة بالكامل
            window.scrollTo({ top: totalHeight, behavior: 'smooth' });
        } else {
            // توجيه ذكي لأول الصفحة بالكامل
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});