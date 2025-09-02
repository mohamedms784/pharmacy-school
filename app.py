from flask import Flask, render_template, request, redirect, jsonify, flash, url_for, send_from_directory
import json
from functools import lru_cache
from werkzeug.utils import secure_filename
import os

app = Flask(__name__)
app.secret_key = '123456'  # مفتاح سري للتطبيق

# إعدادات رفع الملفات
UPLOAD_FOLDER = 'static/images'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'svg'}
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# إنشاء المجلدات لو مش موجودة
for folder in ['categories', 'articles', 'icons']:
    os.makedirs(os.path.join(app.config['UPLOAD_FOLDER'], folder), exist_ok=True)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def save_uploaded_file(file, subfolder):
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], subfolder, filename)
        file.save(filepath)
        return f"images/{subfolder}/{filename}"
    return None

# كاش البيانات
@lru_cache(maxsize=1)
def load_videos_cached():
    return load_videos()

def load_videos():
    if not os.path.exists('videos.json'):
        initial_data = {
            "categories": [
                {
                    "id": 1,
                    "name": "الحموضة",
                    "slug": "acidity",
                    "image": "images/categories/default.png",
                    "videos": [
                        {"title": "علاج الحموضة بطرق طبيعية", "youtube_id": "abc123"}
                    ],
                    "articles": []
                }
            ]
        }
        with open('videos.json', 'w', encoding='utf-8') as f:
            json.dump(initial_data, f, ensure_ascii=False, indent=4)
        return initial_data
    
    with open('videos.json', 'r', encoding='utf-8') as f:
        return json.load(f)

def save_data(data):
    load_videos_cached.cache_clear()
    with open('videos.json', 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=4)

# --- Routes ---
@app.route('/')
def index():
    data = load_videos_cached()
    return render_template('index.html', categories=data['categories'])

@app.route('/category/<string:slug>')
def category(slug):
    data = load_videos_cached()
    category = next((cat for cat in data['categories'] if cat['slug'] == slug), None)
    if not category:
        return "التصنيف غير موجود", 404
    return render_template('category.html', category=category)

@app.route('/article/<int:category_id>/<int:article_id>')
def article(category_id, article_id):
    data = load_videos_cached()
    
    for category in data['categories']:
        if category['id'] == category_id:
            for article in category['articles']:
                if article['id'] == article_id:
                    return render_template('article.html', 
                                         article=article,
                                         category=category)
    
    return "المقال غير موجود", 404

@app.route('/admin')
def admin():
    data = load_videos_cached()
    return render_template('admin.html', categories=data['categories'])

# إضافة تصنيف جديد
@app.route('/admin/add_category', methods=['POST'])
def add_category():
    data = load_videos_cached()
    
    # التعامل مع صورة التصنيف
    image_path = None
    if 'image' in request.files:
        image_file = request.files['image']
        image_path = save_uploaded_file(image_file, 'categories')
    
    new_category = {
        "id": max([cat['id'] for cat in data['categories']], default=0) + 1,
        "name": request.form['name'],
        "slug": request.form['slug'],
        "image": image_path,
        "videos": [],
        "articles": []
    }
    
    data['categories'].append(new_category)
    save_data(data)
    
    flash('تم إضافة التصنيف بنجاح', 'success')
    return redirect('/admin')

# إضافة فيديو
@app.route('/admin/add_video', methods=['POST'])
def add_video():
    data = load_videos_cached()
    category_id = int(request.form['category_id'])
    
    new_video = {
        "title": request.form['title'],
        "youtube_id": request.form['youtube_id']
    }
    
    for category in data['categories']:
        if category['id'] == category_id:
            category['videos'].append(new_video)
            break
    
    save_data(data)
    flash('تم إضافة الفيديو بنجاح', 'success')
    return redirect('/admin')

# إضافة مقال
@app.route('/admin/add_article', methods=['POST'])
def add_article():
    data = load_videos_cached()
    category_id = int(request.form['category_id'])
    
    # التعامل مع صورة المقال
    image_path = None
    if 'image' in request.files:
        image_file = request.files['image']
        image_path = save_uploaded_file(image_file, 'articles')
    
    # إنشاء ID جديد للمقال
    article_id = 1
    for category in data['categories']:
        for article in category['articles']:
            if article['id'] >= article_id:
                article_id = article['id'] + 1
    
    new_article = {
        "id": article_id,
        "title": request.form['title'],
        "content": request.form['content'],
        "image": image_path,
        "read_time": request.form['read_time']
    }
    
    for category in data['categories']:
        if category['id'] == category_id:
            category['articles'].append(new_article)
            break
    
    save_data(data)
    flash('تم إضافة المقال بنجاح', 'success')
    return redirect('/admin')

# حذف فيديو
@app.route('/admin/delete_video/<int:category_id>/<int:video_index>', methods=['POST'])
def delete_video(category_id, video_index):
    data = load_videos_cached()
    
    for category in data['categories']:
        if category['id'] == category_id:
            if 0 <= video_index < len(category['videos']):
                category['videos'].pop(video_index)
                save_data(data)
                flash('تم حذف الفيديو بنجاح', 'success')
                return redirect('/admin')
    
    return "الفيديو غير موجود", 404

# حذف مقال
@app.route('/admin/delete_article/<int:category_id>/<int:article_id>', methods=['POST'])
def delete_article(category_id, article_id):
    data = load_videos_cached()
    
    for category in data['categories']:
        if category['id'] == category_id:
            # البحث عن المقال باستخدام ID
            for i, article in enumerate(category['articles']):
                if article['id'] == article_id:
                    category['articles'].pop(i)
                    save_data(data)
                    flash('تم حذف المقال بنجاح', 'success')
                    return redirect('/admin')
    
    return "المقال غير موجود", 404

# حذف تصنيف كامل
@app.route('/admin/delete_category/<int:category_id>', methods=['POST'])
def delete_category(category_id):
    data = load_videos_cached()
    
    for i, category in enumerate(data['categories']):
        if category['id'] == category_id:
            data['categories'].pop(i)
            save_data(data)
            flash('تم حذف التصنيف بنجاح', 'success')
            return redirect('/admin')
    
    return "التصنيف غير موجود", 404

# حذف جميع محتويات تصنيف
@app.route('/admin/clear_category/<int:category_id>', methods=['POST'])
def clear_category(category_id):
    data = load_videos_cached()
    
    for category in data['categories']:
        if category['id'] == category_id:
            category['videos'] = []
            category['articles'] = []
            save_data(data)
            flash('تم مسح محتويات التصنيف بنجاح', 'success')
            return redirect('/admin')
    
    return "التصنيف غير موجود", 404

# حذف جميع البيانات (Reset)
@app.route('/admin/reset_all', methods=['POST'])
def reset_all():
    # بيانات افتراضية
    initial_data = {
        "categories": [
            {
                "id": 1,
                "name": "الحموضة",
                "slug": "acidity",
                "image": "images/categories/default.png",
                "videos": [
                    {
                        "title": "علاج الحموضة بطرق طبيعية",
                        "youtube_id": "abc123"
                    }
                ],
                "articles": []
            }
        ]
    }
    
    save_data(initial_data)
    flash('تم إعادة تعيين جميع البيانات بنجاح', 'success')
    return redirect('/admin')

# صفحة إدارة الصور
@app.route('/admin/images')
def manage_images():
    images = {
        'categories': [],
        'articles': [],
        'icons': []
    }
    
    for folder in images.keys():
        folder_path = os.path.join(app.config['UPLOAD_FOLDER'], folder)
        if os.path.exists(folder_path):
            for filename in os.listdir(folder_path):
                if allowed_file(filename):
                    images[folder].append({
                        'name': filename,
                        'path': f'images/{folder}/{filename}',
                        'full_path': f'static/images/{folder}/{filename}'
                    })
    
    return render_template('image_manager.html', images=images)

# حذف صورة
@app.route('/admin/delete_image/<string:folder>/<string:filename>', methods=['POST'])
def delete_image(folder, filename):
    if folder not in ['categories', 'articles', 'icons']:
        flash('المجلد غير صحيح', 'danger')
        return redirect(url_for('manage_images'))
    
    file_path = os.path.join(app.config['UPLOAD_FOLDER'], folder, filename)
    
    if os.path.exists(file_path):
        os.remove(file_path)
        flash('تم حذف الصورة بنجاح', 'success')
    else:
        flash('الصورة غير موجودة', 'danger')
    
    return redirect(url_for('manage_images'))

@app.route('/privacy')
def privacy():
    return render_template('privacy.html')

@app.route('/terms')
def terms():
    return render_template('terms.html')

@app.route('/sitemap.xml')
def sitemap():
    return send_from_directory('static', 'sitemap.xml')

# خدمة الروبوتات
@app.route('/robots.txt')
def robots():
    return send_from_directory('static', 'robots.txt')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)