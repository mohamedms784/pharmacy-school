from flask import Flask, render_template, request, redirect, url_for
import json
import os

app = Flask(__name__)

# تحميل البيانات
def load_data():
    if os.path.exists('videos.json'):
        with open('videos.json', 'r', encoding='utf-8') as f:
            return json.load(f)
    return {"categories": []}

# حفظ البيانات
def save_data(data):
    with open('videos.json', 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=4)

# صفحة الأدمن الرئيسية
@app.route('/admin')
def admin_dashboard():
    data = load_data()
    return render_template('admin.html', categories=data['categories'])

# ==================== الإضافة ====================

@app.route('/admin/add_category', methods=['POST'])
def add_category():
    data = load_data()
    new_category = {
        "id": len(data['categories']) + 1,
        "name": request.form['name'],
        "slug": request.form['slug'],
        "videos": [],
        "articles": []
    }
    data['categories'].append(new_category)
    save_data(data)
    return redirect(url_for('admin_dashboard'))

@app.route('/admin/add_video', methods=['POST'])
def add_video():
    data = load_data()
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
    return redirect(url_for('admin_dashboard'))

@app.route('/admin/add_article', methods=['POST'])
def add_article():
    data = load_data()
    category_id = int(request.form['category_id'])
    new_article = {
        "id": sum(len(cat['articles']) for cat in data['categories']) + 1,
        "title": request.form['title'],
        "content": request.form['content'],
        "image": f"static/images/{request.form['image']}",
        "read_time": request.form['read_time']
    }
    for category in data['categories']:
        if category['id'] == category_id:
            category['articles'].append(new_article)
            break
    save_data(data)
    return redirect(url_for('admin_dashboard'))

# ==================== الحذف ====================

@app.route('/admin/delete_video/<int:category_id>/<int:video_index>', methods=['POST'])
def delete_video(category_id, video_index):
    data = load_data()
    for category in data['categories']:
        if category['id'] == category_id:
            if 0 <= video_index < len(category['videos']):
                deleted_video = category['videos'].pop(video_index)
                print(f"تم حذف الفيديو: {deleted_video['title']}")
                save_data(data)
                break
    return redirect(url_for('admin_dashboard'))

@app.route('/admin/delete_article/<int:category_id>/<int:article_index>', methods=['POST'])
def delete_article(category_id, article_index):
    data = load_data()
    for category in data['categories']:
        if category['id'] == category_id:
            if 0 <= article_index < len(category['articles']):
                deleted_article = category['articles'].pop(article_index)
                print(f"تم حذف المقال: {deleted_article['title']}")
                save_data(data)
                break
    return redirect(url_for('admin_dashboard'))

@app.route('/admin/delete_category/<int:category_id>', methods=['POST'])
def delete_category(category_id):
    data = load_data()
    for i, category in enumerate(data['categories']):
        if category['id'] == category_id:
            deleted_category = data['categories'].pop(i)
            print(f"تم حذف التصنيف: {deleted_category['name']}")
            save_data(data)
            break
    return redirect(url_for('admin_dashboard'))

# ==================== تحديث صورة المقال ====================

@app.route('/admin/update_article_image/<int:category_id>/<int:article_index>', methods=['POST'])
def update_article_image(category_id, article_index):
    data = load_data()
    new_image = request.form['image']
    for category in data['categories']:
        if category['id'] == category_id:
            if 0 <= article_index < len(category['articles']):
                category['articles'][article_index]['image'] = f"static/images/{new_image}"
                save_data(data)
                print(f"تم تحديث صورة المقال: {new_image}")
                break
    return redirect(url_for('admin_dashboard'))


if __name__ == '__main__':
    app.run(debug=True, port=5001)
