<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>نظام التقييم والمشاركة والتعليقات</title>
    <style>
        :root {
            --primary-color: #1976D2;
            --secondary-color: #0D47A1;
            --accent-color: #4CAF50;
            --text-dark: #333;
            --text-light: #fff;
        }
        
        body {
            font-family: 'Cairo', sans-serif;
            direction: rtl;
            padding: 20px;
            max-width: 1000px;
            margin: 0 auto;
            background-color: #f8f9fa;
        }
        
        .container {
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            margin-bottom: 30px;
        }
        
        h2 {
            color: var(--primary-color);
            border-bottom: 2px solid var(--accent-color);
            padding-bottom: 10px;
            margin-top: 0;
        }
        
        /* نظام التقييم */
        .article-rating {
            display: flex;
            align-items: center;
            margin: 20px 0;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 10px;
        }
        
        .stars {
            display: flex;
            direction: ltr;
        }
        
        .star {
            font-size: 2rem;
            cursor: pointer;
            color: #ddd;
            transition: color 0.2s;
            margin: 0 5px;
        }
        
        .star:hover,
        .star.active {
            color: #FFD700;
        }
        
        .rating-text {
            margin-right: 15px;
            font-weight: bold;
            color: var(--text-dark);
        }
        
        /* مشاركة المقال */
        .article-share {
            display: flex;
            align-items: center;
            margin: 20px 0;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 10px;
        }
        
        .share-btn {
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 10px 15px;
            border-radius: 5px;
            cursor: pointer;
            transition: background 0.3s;
            display: flex;
            align-items: center;
        }
        
        .share-btn i {
            margin-left: 5px;
        }
        
        .share-btn:hover {
            background: var(--secondary-color);
        }
        
        .share-options {
            display: flex;
            margin-right: 15px;
        }
        
        .share-link {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: white;
            color: #555;
            margin: 0 5px;
            text-decoration: none;
            transition: all 0.3s;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        
        .share-link:hover {
            transform: translateY(-3px);
            box-shadow: 0 5px 10px rgba(0,0,0,0.2);
        }
        
        .share-link.facebook:hover {
            background: #3b5998;
            color: white;
        }
        
        .share-link.twitter:hover {
            background: #1da1f2;
            color: white;
        }
        
        .share-link.whatsapp:hover {
            background: #25d366;
            color: white;
        }
        
        /* نظام التعليقات */
        .article-comments {
            margin: 20px 0;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 10px;
        }
        
        .comments-list {
            max-height: 300px;
            overflow-y: auto;
            margin: 15px 0;
            padding: 10px;
            background: white;
            border-radius: 5px;
            border: 1px solid #ddd;
        }
        
        .comment-item {
            background: white;
            padding: 10px 15px;
            margin: 10px 0;
            border-radius: 5px;
            border-right: 3px solid var(--accent-color);
            box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }
        
        .add-comment {
            display: flex;
            flex-direction: column;
            margin-top: 20px;
        }
        
        .comment-input {
            width: 100%;
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: 5px;
            resize: vertical;
            min-height: 80px;
            margin-bottom: 10px;
            font-family: inherit;
        }
        
        .comment-btn {
            align-self: flex-start;
            background: var(--accent-color);
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            transition: background 0.3s;
        }
        
        .comment-btn:hover {
            background: #388E3C;
        }
        
        /* تصميم متجاوب */
        @media (max-width: 768px) {
            .article-rating,
            .article-share {
                flex-direction: column;
                align-items: flex-start;
            }
            
            .rating-text,
            .share-options {
                margin-bottom: 10px;
            }
            
            .stars {
                margin-top: 10px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>نظام التقييم</h2>
        <div class="article-rating">
            <span class="rating-text">(0 تقييم)</span>
            <div class="stars" data-article-id="1">
                <span class="star" data-value="1">★</span>
                <span class="star" data-value="2">★</span>
                <span class="star" data-value="3">★</span>
                <span class="star" data-value="4">★</span>
                <span class="star" data-value="5">★</span>
            </div>
        </div>
    </div>

    <div class="container">
        <h2>مشاركة المقال</h2>
        <div class="article-share">
            <div class="share-options">
                <a href="#" class="share-link facebook" data-platform="facebook"><i class="fab fa-facebook-f"></i></a>
                <a href="#" class="share-link twitter" data-platform="twitter"><i class="fab fa-twitter"></i></a>
                <a href="#" class="share-link whatsapp" data-platform="whatsapp"><i class="fab fa-whatsapp"></i></a>
            </div>
            <button class="share-btn" onclick="shareArticle('عنوان المقال الافتراضي')">
                <i class="fas fa-share-alt"></i> مشاركة
            </button>
        </div>
    </div>

    <div class="container">
        <h2>نظام التعليقات</h2>
        <div class="article-comments">
            <h5>التعليقات (<span class="comments-count">0</span>)</h5>
            <div class="comments-list">
                <!-- التعليقات تظهر هنا -->
            </div>
            
            <div class="add-comment">
                <textarea class="comment-input" placeholder="اكتب تعليقك هنا..."></textarea>
                <button class="comment-btn">إضافة تعليق</button>
            </div>
        </div>
    </div>

    <!-- Font Awesome -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/js/all.min.js"></script>
    
    <!-- الكود المحسّن -->
    <script>
        // كائن عام لحفظ البيانات (يمكن استبداله بقاعدة بيانات حقيقية)
        const appData = {
            ratings: {},
            comments: {}
        };
        
        // ===== نظام التقييم =====
        document.querySelectorAll('.stars').forEach(initRatingSystem);
        
        function initRatingSystem(starsContainer) {
            const articleId = starsContainer.dataset.articleId;
            const stars = starsContainer.querySelectorAll('.star');
            const ratingText = starsContainer.closest('.article-rating').querySelector('.rating-text');
            
            // تحميل التقييم المحفوظ (لو وجد)
            loadSavedRating(articleId, stars, ratingText);
            
            // إضافة event listeners للنجوم
            stars.forEach(star => {
                star.addEventListener('click', () => {
                    const value = parseInt(star.dataset.value);
                    rateArticle(articleId, value, stars, ratingText);
                });
                
                // تأثير عند التمرير على النجوم
                star.addEventListener('mouseenter', () => {
                    const hoverValue = parseInt(star.dataset.value);
                    highlightStars(hoverValue, stars);
                });
                
                star.addEventListener('mouseleave', () => {
                    const currentRating = appData.ratings[articleId] || 0;
                    highlightStars(currentRating, stars);
                });
            });
        }
        
        function loadSavedRating(articleId, stars, ratingText) {
            if (appData.ratings[articleId]) {
                highlightStars(appData.ratings[articleId], stars);
                updateRatingText(appData.ratings[articleId], ratingText);
            }
        }
        
        function rateArticle(articleId, rating, stars, ratingText) {
            // حفظ التقييم
            appData.ratings[articleId] = rating;
            
            // تحديث الواجهة
            highlightStars(rating, stars);
            updateRatingText(rating, ratingText);
            
            // هنا يمكن إضافة كود لإرسال التقييم للخادم
            console.log(`تم تقييم المقال ${articleId} بـ ${rating} نجوم`);
        }
        
        function highlightStars(count, stars) {
            stars.forEach(star => {
                const starValue = parseInt(star.dataset.value);
                star.classList.toggle('active', starValue <= count);
            });
        }
        
        function updateRatingText(rating, ratingText) {
            ratingText.textContent = `(${rating} تقييم)`;
        }
        
        // ===== نظام المشاركة =====
        function shareArticle(title) {
            if (navigator.share) {
                // استخدام Web Share API إذا متاح
                navigator.share({
                    title: title,
                    text: 'اقرأ هذا المقال المميز',
                    url: window.location.href
                }).then(() => {
                    console.log('تم المشاركة بنجاح');
                }).catch(err => {
                    console.log('حدث خطأ في المشاركة:', err);
                });
            } else {
                // Fallback للشاشة المنبثقة
                openShareDialog(title);
            }
        }
        
        function openShareDialog(title) {
            // افتح dialog للمشاركة يدوياً
            const shareDialog = document.createElement('div');
            shareDialog.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: white;
                padding: 20px;
                border-radius: 10px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                z-index: 1000;
                text-align: center;
            `;
            
            shareDialog.innerHTML = `
                <h3>مشاركة المقال</h3>
                <p>اختر平台 للمشاركة:</p>
                <div style="display: flex; justify-content: center; gap: 10px; margin: 15px 0;">
                    <button onclick="shareToPlatform('facebook')" style="background: #3b5998; color: white; border: none; padding: 10px; border-radius: 5px; cursor: pointer;">فيسبوك</button>
                    <button onclick="shareToPlatform('twitter')" style="background: #1da1f2; color: white; border: none; padding: 10px; border-radius: 5px; cursor: pointer;">تويتر</button>
                    <button onclick="shareToPlatform('whatsapp')" style="background: #25d366; color: white; border: none; padding: 10px; border-radius: 5px; cursor: pointer;">واتساب</button>
                </div>
                <button onclick="document.body.removeChild(this.parentElement)" style="background: #ccc; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer;">إلغاء</button>
            `;
            
            document.body.appendChild(shareDialog);
        }
        
        // إضافة event listeners لروابط المشاركة
        document.querySelectorAll('.share-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const platform = link.dataset.platform;
                shareToPlatform(platform);
            });
        });
        
        function shareToPlatform(platform) {
            const url = encodeURIComponent(window.location.href);
            const title = encodeURIComponent(document.title);
            
            const urls = {
                facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
                twitter: `https://twitter.com/intent/tweet?text=${title}&url=${url}`,
                whatsapp: `https://wa.me/?text=${title} ${url}`
            };
            
            if (urls[platform]) {
                window.open(urls[platform], '_blank', 'width=600,height=400');
            }
            
            // إغلاق dialog المشاركة إذا كان مفتوحاً
            const shareDialog = document.querySelector('div[style*="position: fixed"]');
            if (shareDialog) {
                document.body.removeChild(shareDialog);
            }
        }
        
        // ===== نظام التعليقات =====
        const commentBtn = document.querySelector('.comment-btn');
        const commentInput = document.querySelector('.comment-input');
        const commentsList = document.querySelector('.comments-list');
        const commentsCount = document.querySelector('.comments-count');
        
        commentBtn.addEventListener('click', addNewComment);
        
        // السماح بإرسال التعليق بالضغط على Enter (مع الاستمرار على Shift+Enter للسطر الجديد)
        commentInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                addNewComment();
            }
        });
        
        function addNewComment() {
            const commentText = commentInput.value.trim();
            
            if (commentText) {
                // إنشاء عنصر التعليق الجديد
                const commentItem = document.createElement('div');
                commentItem.className = 'comment-item';
                commentItem.innerHTML = `
                    <div style="display: flex; align-items: center; margin-bottom: 5px;">
                        <strong>مستخدم</strong>
                        <span style="margin: 0 10px; color: #999;">•</span>
                        <small style="color: #777;">الآن</small>
                    </div>
                    <p style="margin: 0;">${commentText}</p>
                `;
                
                // إضافة التعليق إلى القائمة
                commentsList.appendChild(commentItem);
                
                // مسح حقل الإدخال
                commentInput.value = '';
                
                // تحديث عدد التعليقات
                updateCommentsCount();
                
                // حفظ التعليق (يمكن إرساله للخادم هنا)
                saveComment(commentText);
                
                // Scroll إلى التعليق الجديد
                commentItem.scrollIntoView({ behavior: 'smooth' });
            }
        }
        
        function updateCommentsCount() {
            const count = document.querySelectorAll('.comment-item').length;
            commentsCount.textContent = count;
        }
        
        function saveComment(comment) {
            // هنا يمكن إضافة كود لحفظ التعليق في الخادم
            console.log('تم حفظ التعليق:', comment);
            
            // تخزين محلي (مؤقت)
            if (!appData.comments['article1']) {
                appData.comments['article1'] = [];
            }
            appData.comments['article1'].push({
                text: comment,
                timestamp: new Date().toISOString()
            });
        }
        
        // تحميل التعليقات المحفوظة عند بدء التحميل
        window.addEventListener('load', () => {
            // محاكاة تحميل بعض التعليقات (يمكن استبدالها بتحميل حقيقي)
            setTimeout(() => {
                if (Math.random() > 0.5) {
                    const sampleComments = [
                        "مقال رائع! شكراً على المعلومات القيمة.",
                        "هل هناك المزيد من المصادر حول هذا الموضوع؟",
                        "استفدت كثيراً من هذا المقال، شكراً لكم."
                    ];
                    
                    sampleComments.forEach(comment => {
                        const commentItem = document.createElement('div');
                        commentItem.className = 'comment-item';
                        commentItem.innerHTML = `
                            <div style="display: flex; align-items: center; margin-bottom: 5px;">
                                <strong>مستخدم</strong>
                                <span style="margin: 0 10px; color: #999;">•</span>
                                <small style="color: #777;">منذ ساعة</small>
                            </div>
                            <p style="margin: 0;">${comment}</p>
                        `;
                        commentsList.appendChild(commentItem);
                    });
                    
                    updateCommentsCount();
                }
            }, 1000);
        });
    </script>
</body>
</html>