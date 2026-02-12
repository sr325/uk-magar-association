-- UK Magar Association - Seed Data

-- Slideshow Images
INSERT INTO slideshow_images (title, image_url, description, display_order) VALUES
('Welcome to UK Magar Association', 'https://placehold.co/1200x500/8B1A1A/FFFFFF?text=UK+Magar+Association', 'Connecting the Magar community across the United Kingdom', 1),
('Cultural Heritage', 'https://placehold.co/1200x500/D4A843/FFFFFF?text=Cultural+Heritage', 'Preserving and celebrating our rich Magar traditions', 2),
('Community Events', 'https://placehold.co/1200x500/1A1A2E/FFFFFF?text=Community+Events', 'Join us for cultural celebrations and gatherings', 3);

-- Events
INSERT INTO events (title, description, date, end_date, location, image_url, is_featured) VALUES
('Magar New Year Celebration 2026', 'Join us for the grand celebration of Magar New Year! Enjoy traditional music, dance performances, authentic Magar cuisine, and cultural exhibitions. All community members and friends are welcome.', '2026-03-15 14:00:00+00', '2026-03-15 22:00:00+00', 'Community Hall, London', 'https://placehold.co/800x400/8B1A1A/FFFFFF?text=New+Year', true),
('Cultural Dance Workshop', 'Learn traditional Magar dance forms from experienced instructors. This workshop is suitable for all ages and skill levels. Traditional attire will be provided for participants.', '2026-04-20 10:00:00+00', '2026-04-20 16:00:00+00', 'Dance Studio, Birmingham', 'https://placehold.co/800x400/D4A843/FFFFFF?text=Dance+Workshop', true),
('Annual General Meeting', 'Annual general meeting of the UK Magar Association. All members are encouraged to attend. We will discuss the yearly report, upcoming plans, and elect new committee members.', '2026-05-10 11:00:00+00', '2026-05-10 15:00:00+00', 'Conference Center, Manchester', 'https://placehold.co/800x400/1A1A2E/FFFFFF?text=AGM', false),
('Youth Sports Tournament', 'Annual inter-community sports tournament featuring football, volleyball, and cricket. Teams from all UK Magar chapters are invited to participate.', '2026-06-28 09:00:00+00', '2026-06-28 18:00:00+00', 'Sports Ground, Reading', 'https://placehold.co/800x400/2D8B4A/FFFFFF?text=Sports', false),
('Dashain Celebration', 'Celebrate the festival of Dashain together with the community. Traditional tikka ceremony, feasting, and cultural programs for the whole family.', '2026-10-05 12:00:00+00', '2026-10-05 21:00:00+00', 'Banquet Hall, London', 'https://placehold.co/800x400/8B1A1A/FFFFFF?text=Dashain', true);

-- News
INSERT INTO news (title, content, excerpt, image_url, author) VALUES
('UK Magar Association Launches New Website', 'We are excited to announce the launch of our brand new website! This platform will serve as a central hub for all community information, events, news, and cultural resources. Members can stay updated with the latest happenings and access educational materials about our rich Magar heritage.', 'New website launched to serve as a central hub for the UK Magar community.', 'https://placehold.co/800x400/8B1A1A/FFFFFF?text=New+Website', 'Admin'),
('Community Fundraiser Raises £5,000', 'Thanks to the generous contributions of our community members, our recent fundraiser has successfully raised £5,000. These funds will go towards supporting community programs, cultural events, and educational scholarships for young Magar students in the UK.', 'Successful fundraiser raises £5,000 for community programs.', 'https://placehold.co/800x400/D4A843/FFFFFF?text=Fundraiser', 'Admin'),
('Partnership with Nepal Embassy', 'The UK Magar Association has established a formal partnership with the Embassy of Nepal in London. This collaboration will help facilitate cultural exchange programs and support community members with consular services.', 'New partnership established with the Embassy of Nepal in London.', 'https://placehold.co/800x400/1A1A2E/FFFFFF?text=Partnership', 'Admin');

-- Notifications
INSERT INTO notifications (title, message, type, is_active, starts_at, expires_at) VALUES
('Membership Renewal Open', 'Annual membership renewal is now open. Please renew your membership before March 31, 2026 to continue enjoying all benefits.', 'info', true, now(), '2026-03-31 23:59:59+00'),
('New Year Event Registration', 'Registration for the Magar New Year Celebration is now open! Limited seats available. Register early to secure your spot.', 'warning', true, now(), '2026-03-10 23:59:59+00');

-- Committee Members
INSERT INTO committee_members (name, role, position, bio, email, display_order) VALUES
('Ram Bahadur Thapa', 'President', 'Chairperson', 'Leading the UK Magar Association since 2022. Dedicated to uniting the Magar community across the UK.', 'president@ukmagarassociation.org', 1),
('Sita Rana', 'Vice President', 'Vice Chairperson', 'Passionate about preserving Magar culture and traditions for future generations.', 'vp@ukmagarassociation.org', 2),
('Bikram Ale', 'Secretary', 'General Secretary', 'Managing day-to-day operations and communications of the association.', 'secretary@ukmagarassociation.org', 3),
('Maya Gurung', 'Treasurer', 'Financial Officer', 'Overseeing financial management and ensuring transparent operations.', 'treasurer@ukmagarassociation.org', 4);

-- Executive Members
INSERT INTO executive_members (name, role, position, bio, display_order) VALUES
('Hari Thapa Magar', 'Youth Coordinator', 'Executive Member', 'Organizing youth programs and sports events for the community.', 1),
('Parvati Rana', 'Cultural Secretary', 'Executive Member', 'Preserving and promoting Magar cultural heritage through events and education.', 2),
('Dhan Bahadur Pun', 'Media Coordinator', 'Executive Member', 'Managing social media and communications for the association.', 3);

-- History Sections
INSERT INTO history_sections (title, content, display_order) VALUES
('Origins of the Magar People', 'The Magar people are one of the largest ethnic groups in Nepal, with a rich history dating back thousands of years. Known for their bravery, martial traditions, and deep connection to the land, the Magar have made significant contributions to Nepalese culture and history.', 1),
('Magar Community in the UK', 'The Magar community in the United Kingdom has grown significantly over the past few decades. Many Magars came to the UK through military service with the British Gurkha regiments, while others arrived for education and employment opportunities.', 2),
('Formation of UK Magar Association', 'The UK Magar Association was established to unite Magar families living across the United Kingdom. The association serves as a bridge between our ancestral heritage and our lives in the UK, organizing cultural events, providing community support, and preserving our language and traditions for future generations.', 3);

-- Membership Info
INSERT INTO membership_info (title, content, benefits, fee_details, contact_email, contact_phone) VALUES
('UK Magar Association Membership', 'Join the UK Magar Association and become part of our growing community. Membership is open to all individuals of Magar heritage and those who support our cultural mission.', ARRAY['Access to all community events and programs', 'Voting rights in annual general meetings', 'Discounted rates for cultural workshops', 'Community support network', 'Monthly newsletter'], '£25 per year for individual membership. £40 per year for family membership.', 'membership@ukmagarassociation.org', '+44 7700 900000');

-- Contact Info
INSERT INTO contact_info (address, email, phone, facebook_url) VALUES
('UK Magar Association, Community House, London, United Kingdom', 'info@ukmagarassociation.org', '+44 7700 900000', 'https://facebook.com/ukmagarassociation');

-- Language Resources
INSERT INTO language_resources (category, english_word, magar_word, pronunciation, display_order) VALUES
('Greetings', 'Hello', 'Namaskar', 'Na-mas-kar', 1),
('Greetings', 'How are you?', 'Kasto cha?', 'Kas-to cha', 2),
('Greetings', 'Thank you', 'Dhanyabad', 'Dhan-ya-bad', 3),
('Greetings', 'Goodbye', 'Namaste', 'Na-mas-te', 4),
('Family', 'Father', 'Baa/Buwa', 'Baa / Bu-wa', 5),
('Family', 'Mother', 'Aama', 'Aa-ma', 6),
('Family', 'Brother', 'Daju/Bhai', 'Da-ju / Bhai', 7),
('Family', 'Sister', 'Didi/Bahini', 'Di-di / Ba-hi-ni', 8),
('Numbers', 'One', 'Ek', 'Ek', 9),
('Numbers', 'Two', 'Dui', 'Du-i', 10),
('Numbers', 'Three', 'Tin', 'Tin', 11),
('Numbers', 'Four', 'Char', 'Char', 12),
('Numbers', 'Five', 'Panch', 'Panch', 13);

-- Clothing Guides
INSERT INTO clothing_guides (title, gender, description, steps, display_order) VALUES
('Daura Suruwal', 'men', 'The traditional dress for Magar men, consisting of a double-breasted garment (daura) and trousers (suruwal).', '[{"step": 1, "title": "Wear the Suruwal", "description": "Put on the suruwal (trousers) first. These are loose-fitting pants that taper at the ankles. Tie the waist string securely.", "image_url": null}, {"step": 2, "title": "Put on the Daura", "description": "Wear the daura (top) over your undershirt. The daura has no buttons - it ties on the side with strings (nara).", "image_url": null}, {"step": 3, "title": "Tie the Inner Strings", "description": "Tie the inner strings of the daura first, securing the inner flap to the right side of your body.", "image_url": null}, {"step": 4, "title": "Tie the Outer Strings", "description": "Then tie the outer strings, pulling the outer flap to your left side and securing it.", "image_url": null}, {"step": 5, "title": "Add the Topi", "description": "Complete the outfit with a Dhaka topi (traditional cap) placed on your head.", "image_url": null}]', 1),
('Gunyu Cholo', 'women', 'The traditional dress for Magar women, consisting of a sari-like garment (gunyu) and a blouse (cholo).', '[{"step": 1, "title": "Wear the Cholo", "description": "Start by wearing the cholo (blouse). This is a fitted, short-sleeved blouse that ties or buttons at the front.", "image_url": null}, {"step": 2, "title": "Wrap the Gunyu", "description": "Take the gunyu (a long piece of fabric similar to a sari) and tuck one end into your waist on the right side.", "image_url": null}, {"step": 3, "title": "Pleat and Drape", "description": "Make neat pleats in the front and tuck them into your waist. Then drape the remaining fabric over your left shoulder.", "image_url": null}, {"step": 4, "title": "Secure with Patuki", "description": "Wrap the patuki (waist belt/sash) around your waist to keep the gunyu secured in place.", "image_url": null}, {"step": 5, "title": "Add Accessories", "description": "Complete the look with traditional jewelry including bulaki (nose ring), tilhari (green bead necklace for married women), and bangles.", "image_url": null}]', 2);

-- Translations (UI strings)
INSERT INTO translations (key, en, np) VALUES
('nav.home', 'Home', 'गृहपृष्ठ'),
('nav.events', 'Events', 'कार्यक्रमहरू'),
('nav.about', 'About', 'हाम्रोबारे'),
('nav.about.leadership', 'Leadership', 'नेतृत्व'),
('nav.about.membership', 'Membership', 'सदस्यता'),
('nav.about.history', 'History', 'इतिहास'),
('nav.about.contact', 'Contact', 'सम्पर्क'),
('nav.learn', 'Learn', 'सिक्नुहोस्'),
('nav.learn.language', 'Language', 'भाषा'),
('nav.learn.clothes', 'Clothes', 'पोशाक'),
('nav.news', 'News', 'समाचार'),
('nav.notifications', 'Notifications', 'सूचनाहरू'),
('nav.admin', 'Admin', 'प्रशासन'),
('home.welcome', 'Welcome to UK Magar Association', 'बेलायत मगर संघमा स्वागत छ'),
('home.subtitle', 'Connecting the Magar community across the United Kingdom', 'बेलायतभर मगर समुदायलाई जोड्दै'),
('home.upcoming_events', 'Upcoming Events', 'आगामी कार्यक्रमहरू'),
('home.latest_news', 'Latest News', 'ताजा समाचार'),
('home.view_all', 'View All', 'सबै हेर्नुहोस्'),
('events.title', 'Events', 'कार्यक्रमहरू'),
('events.no_events', 'No upcoming events', 'कुनै आगामी कार्यक्रम छैन'),
('about.leadership_title', 'Our Leadership', 'हाम्रो नेतृत्व'),
('about.membership_title', 'Membership', 'सदस्यता'),
('about.history_title', 'Our History', 'हाम्रो इतिहास'),
('about.contact_title', 'Contact Us', 'हामीलाई सम्पर्क गर्नुहोस्'),
('learn.language_title', 'Learn Magar Language', 'मगर भाषा सिक्नुहोस्'),
('learn.clothes_title', 'Traditional Clothing', 'परम्परागत पोशाक'),
('news.title', 'News', 'समाचार'),
('notifications.title', 'Notifications', 'सूचनाहरू'),
('common.read_more', 'Read More', 'थप पढ्नुहोस्'),
('common.back', 'Back', 'पछाडि'),
('common.loading', 'Loading...', 'लोड हुँदैछ...'),
('common.no_data', 'No data available', 'कुनै डाटा उपलब्ध छैन'),
('footer.copyright', '© 2026 UK Magar Association. All rights reserved.', '© २०२६ बेलायत मगर संघ। सर्वाधिकार सुरक्षित।'),
('footer.tagline', 'Preserving our heritage, building our future', 'हाम्रो सम्पदा जोगाउँदै, हाम्रो भविष्य निर्माण गर्दै');
