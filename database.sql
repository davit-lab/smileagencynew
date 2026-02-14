
-- 1. საიტის კონტენტის ცხრილი (CMS)
CREATE TABLE IF NOT EXISTS site_content (
    id INT PRIMARY KEY,
    ka_data JSONB DEFAULT '{}'::jsonb,
    en_data JSONB DEFAULT '{}'::jsonb,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. ექიმების ცხრილი გაფართოებული ველებით
CREATE TABLE IF NOT EXISTS team_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_ka TEXT NOT NULL,
    name_en TEXT NOT NULL,
    role_ka TEXT NOT NULL,
    role_en TEXT NOT NULL,
    image_url TEXT,
    bio_ka TEXT,
    bio_en TEXT,
    education_ka TEXT,
    education_en TEXT,
    specialization_ka TEXT,
    specialization_en TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. ბლოგების ცხრილი
CREATE TABLE IF NOT EXISTS blog_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    title_ka TEXT NOT NULL,
    title_en TEXT NOT NULL,
    content_ka TEXT NOT NULL,
    content_en TEXT NOT NULL,
    category_ka TEXT NOT NULL,
    category_en TEXT NOT NULL,
    excerpt_ka TEXT,
    excerpt_en TEXT,
    image_url TEXT,
    post_date TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. ჯავშნების ცხრილი
CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    doctor TEXT,
    concern TEXT,
    message TEXT,
    date TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- საწყისი მონაცემის ჩამატება თუ არ არსებობს
INSERT INTO site_content (id, ka_data, en_data) 
VALUES (1, '{}', '{}') 
ON CONFLICT (id) DO NOTHING;
