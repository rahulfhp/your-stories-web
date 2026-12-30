// Blogs cards data
export interface Blogs {
    id: number;
    category: string;
    image: string;
    imageAlt?: string;
    imageWidth?: number;
    imageHeight?: number;
    author: string;
    title: string;
    date: string;
}

export function getBlogAuthorAvatar(author: string): string | null {
    const normalizedAuthor = author.trim().toLowerCase();
    if (normalizedAuthor === "rahul purswani") {
        return "/yourhour-website-img/your-hour-team/rahul.webp";
    }
    if (normalizedAuthor === "nikhil chourasiya") {
        return "/yourhour-website-img/your-hour-team/nikhil.webp";
    }
    if (normalizedAuthor === "shivam soni") {
        return "/yourhour-website-img/your-hour-team/shivam_soni.webp";
    }
    if (normalizedAuthor === "lakhan panwar") {
        return "/yourhour-website-img/your-hour-team/lakhan.webp";
    }
    return normalizedAuthor === "yora" ? "/yourhour-website-img/blog/yora.webp" : null;
}

export function getBlogAuthorAvatarStyle(author: string) {
    const normalizedAuthor = author.trim().toLowerCase();
    if (normalizedAuthor === "nikhil chourasiya") {
        return { objectPosition: "center top", transform: "scale(3)", transformOrigin: "center 40%" };
    }
    if (normalizedAuthor === "shivam soni") {
        return { objectPosition: "center", transform: "scale(2.8)", transformOrigin: "51% 8%" };
    }
    if (normalizedAuthor === "lakhan panwar") {
        return { objectPosition: "center", transform: "scale(1.35)", transformOrigin: "center top" };
    }
    return undefined;
}

export function getBlogAuthorProfile(author: string): string | null {
    const normalizedAuthor = author.trim().toLowerCase();
    if (normalizedAuthor === "rahul purswani") {
        return "https://www.linkedin.com/in/rahul-purswani-5266a419/";
    }
    if (normalizedAuthor === "nikhil chourasiya") {
        return "https://www.linkedin.com/in/nikhil-chourasiya-a4aab926b/";
    }
    if (normalizedAuthor === "shivam soni") {
        return "https://www.linkedin.com/in/shivam-soni-803068118/";
    }
    if (normalizedAuthor === "lakhan panwar") {
        return "https://www.linkedin.com/in/lakhan-panwar-5b3138208/";
    }
    return null;
}

export const blogs: Blogs[] = [
    {
        id: 20,
        category: "2026",
        image: "/yourhour-website-img/blog/kids-screen-habits-cover.webp",
        imageWidth: 1200,
        imageHeight: 630,
        imageAlt: "android tv parental control",
        author: "Rahul Purswani",
        title: "How to Create Healthy Screen Habits for Kids at Home",
        date: "December 30, 2026",
    },
    {
        id: 19,
        category: "2026",
        image: "/yourhour-website-img/blog/screen-time-cover.webp",
        imageWidth: 1200,
        imageHeight: 630,
        imageAlt: "How to Reduce Screen Time | Screen Time in Android | Limit Screen Time | Screen Time Tracker App",
        author: "Lakhan Panwar",
        title: "How to Reduce Screen Time Without Deleting Your Favourite Apps?",
        date: "December 29, 2026",
    },
    {
        id: 18,
        category: "2026",
        image: "/yourhour-website-img/blog/5_Best_Time_Management_Apps_2027.webp",
        imageWidth: 1672,
        imageHeight: 941,
        imageAlt: "Time Management Apps for 2027 | Screen Time Tracking | Screen Time Management",
        author: "Shivam Soni",
        title: "5 Best Time Management Apps for 2027 | Comparison Guide",
        date: "December 28, 2026",
    },
    {
        id: 17,
        category: "2026",
        image: "/yourhour-website-img/blog/digital-detox-2027-cover.webp",
        imageWidth: 1200,
        imageHeight: 630,
        imageAlt: "2027 Digital Detox Challenge: Reclaim Your First 7 Days",
        author: "Rahul Purswani",
        title: "2027 Digital Detox Challenge: Reclaim Your First 7 Days",
        date: "December 24, 2026",
    },
    {
        id: 16,
        category: "2026",
        image: "/yourhour-website-img/blog/5_best_app_blockers_for_students.webp",
        imageWidth: 1774,
        imageHeight: 887,
        imageAlt: "5 Best App Blockers for Students",
        author: "Lakhan Panwar",
        title: "5 Best App Blockers for Students in 2027 to Reclaim Focus",
        date: "December 22, 2026",
    },
    {
        id: 15,
        category: "2026",
        image: "/yourhour-website-img/blog/how_to_block_reel.webp",
        imageWidth: 1200,
        imageHeight: 630,
        author: "Shivam Soni",
        title: "How to Block Instagram Reels and YouTube Shorts | Android & iOS",
        date: "December 19, 2026",
    },
    {
        id: 14,
        category: "2026",
        image: "/yourhour-website-img/blog/dopamine_detox_a_7_day_reset_plan.webp",
        author: "Rahul Purswani",
        title: "Dopamine Detox Beginner’s Guide: A Practical 7-Day Plan",
        date: "December 17, 2026",
    },
    {
        id: 13,
        category: "2026",
        image: "/yourhour-website-img/blog/digital_wellbeing_5_powerful_habits.webp",
        author: "Nikhil Chourasiya",
        title: "What Is Digital Wellbeing? 5 Powerful Habits to Stop Doomscrolling",
        date: "December 16, 2026",
    },
    {
        id: 1,
        category: "2020",
        image: "/yourhour-website-img/yourhourapp_Letter-To-Device_gap.webp",
        author: "Wesley D'Souza",
        title: "A Letter To My Smartphone!",
        date: "Mar 14, 2020",
    },
    {
        id: 2,
        category: "2020",
        image:
            "/yourhour-website-img/yourhourapp_Girl-using-charging-smartphone_gap.webp",
        author: "Wesley D'Souza",
        title: "Phone Addiction",
        date: "April 16, 2020",
    },
    {
        id: 3,
        category: "2020",
        image: "/yourhour-website-img/yourhourapp_Humanity_gap.webp",
        author: "Wesley D'Souza",
        title: "The Great Covid Realisation",
        date: "May 18, 2020",
    },
    {
        id: 4,
        category: "2020",
        image: "/yourhour-website-img/yourhourapp_meditation_gap.webp",
        author: "Wesley D'Souza",
        title: "Mindfulness and Productivity",
        date: "June 21, 2020",
    },
    {
        id: 5,
        category: "2020",
        image: "/yourhour-website-img/yourhourapp_Nickel-Boys_gap.webp",
        author: "Wesley D'Souza",
        title:
            "A Review of Colson Whitehead's Pulitzer Prize-winning novel 'Nickel Boys'",
        date: "July 01, 2020",
    },
    {
        id: 6,
        category: "2019",
        image: "/yourhour-website-img/yourhourapp_looking-for-solution_gap.webp",
        author: "Daksh Haldar",
        title: "Procrastination and Ways to Overcome It",
        date: "June 30, 2019",
    },
    {
        id: 7,
        category: "2019",
        image: "/yourhour-website-img/yourhourapp_To-Do-List_gap.webp",
        author: "Daksh Haldar",
        title: "Three Ways to Manage Your Time",
        date: "May 14, 2019",
    },
    {
        id: 8,
        category: "2019",
        image: "/yourhour-website-img/yourhourapp_work-from-home-and-office_gap.webp",
        author: "Daksh Haldar",
        title: "The Office Away From Office",
        date: "June 16, 2019",
    },
    {
        id: 9,
        category: "2019",
        image: "/yourhour-website-img/Youhour_app_Top.webp",
        author: "Daksh Haldar",
        title: 'The Difference between "AVERAGE AND SUCCESS"',
        date: "July 16, 2019",
    },
    {
        id: 10,
        category: "2018",
        image: "/yourhour-website-img/yourhourapp_relationship_gap5_3.webp",
        author: "Jamila Johar",
        title: '"YOUNG V/S THE OLD!" Smart Phones Seperating Generations!',
        date: "March 16, 2018",
    },
    {
        id: 11,
        category: "2018",
        image: "/yourhour-website-img/YourHour_app_NewDrug.webp",
        author: "Jamila Johar",
        title: '"MOBILE ADDICTION" The Show Behind!',
        date: "April 16, 2018",
    },
    {
        id: 12,
        category: "2019",
        image: "/yourhour-website-img/YourHour_app_Boredom_Top.webp",
        author: "Daksh Haldar",
        title: '"BOREDOM = CREATIVITY" The Art Of Doing Nothing!',
        date: "June 10, 2019",
    },
];

// Shared latest-post selection for the homepage and blog detail page.
export const popularPosts = [...blogs]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime() || b.id - a.id)
    .slice(0, 3)
    .map(({ id, title, date, image, imageWidth, imageHeight }) => ({ id, title, date, image, imageWidth, imageHeight }));

// Blogs detailed data
export interface BlogSection {
    type: 'text' | 'heading' | 'sectionHeading' | 'subheading' | 'minorHeading' | 'quote' | 'image' | 'list' | 'orderedList' | 'table';
    content?: string;
    src?: string;
    alt?: string;
    caption?: string;
    items?: string[];
    headers?: string[];
    rows?: string[][];
    links?: { text: string; href: string }[];
}

export interface Blog {
    id: number;
    title: string;
    author: string;
    date: string;
    category: string;
    image: string;
    imageAlt?: string;
    description?: string;
    keywords?: string[];
    sections: BlogSection[];
}

export interface BlogData {
    [key: number]: Blog;
}

export const blogData: BlogData = {
    1: {
        id: 1,
        title: "A Letter To My Smartphone!",
        author: "Wesley D'Souza",
        date: "Mar 14, 2020",
        category: "2020",
        image: "/yourhour-website-img/yourhourapp_Letter-To-Device_gap.webp",
        sections: [
            {
                type: "text",
                content:
                    "Dear Device,\n\nOf all the people I could write to, tonight I choose to write to you. This is not a love letter, but always remember that I have a lot of love for you. It's just that, at some point, your love turns toxic. Sorry.",
            },
            {
                type: "text",
                content:
                    "I remember the day you arrived home. I remember unpacking you, chucking aside the warranty information papers, the user guide, and all unnecessary other paraphernalia. I remember how I ran into my garden and started to snap away at the various flowers that grew there- all to test the camera. It was beautiful. I did not know how many flowers were there until that day in the garden. You brought them to my attention.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_Texting-With-Colleague-Smartphone_gap.webp",
                alt: "Phone addiction illustration",
            },
            {
                type: "text",
                content:
                    "Then the day a horrible accident befell the both of us. A prankster cousin pushed us into the swimming pool. And the dive that we went for, was your last. After that, you were never the same. And yet, the efforts to resuscitate you were long-drawn. Many remedies were tried and tested. To no avail.",
            },
            {
                type: "text",
                content:
                    "In the dark night, with you not there to keep me company, I began to think about how my life had revolved around you. Far more than is acceptable. That I would treat you better than I was treating most humans! Unthinkable. And yet. Here we are.",
            },
            {
                type: "text",
                content:
                    "And so, tonight, I’, breaking up with you. No, not entirely. I can never do without you. But I’ve decided to keep my distance. I have learnt my lesson well. Perhaps, one day, I shall truly be done with you. One day, I shall wash my hands of you.",
            },
        ],
    },

    2: {
        id: 2,
        title: "Phone Addiction",
        author: "Wesley D'Souza",
        date: "April 16, 2020",
        category: "2020",
        image: "/yourhour-website-img/yourhourapp_Friends-social-media_gap.webp",
        sections: [
            {
                type: "text",
                content:
                    "In the world as we know it today, technology plats a very significant role. It has enabled us to scale great heights, achieve our goals, make advances in medical science. Truly, the pros of modern technology are innumerable. Technology has made itself so indispensable to us, that it has permeated very sphere of our lives.",
            },
            {
                type: "text",
                content:
                    "While this is not entirely bad, the dependence we have on technology can be crippling in its absence. The problem of cell phone overuse, attracted the attention of various agencies who sought to study the matter more minutely. They decided that this smartphone dependence is a form of psychological or behavioural dependence associated with the smartphone.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_Girl-using-charging-smartphone_gap.webp",
                alt: "Young people using phones",
            },
            {
                type: "quote",
                content:
                    "It is an addiction,that has gone right to the heart of our society. This addiction has had an adverse effect on human communication which is odd, because the phone made the world a smaller place and made it easier to reach people in the first place! It is a constant complaint of parents that their children don’t look up from their phones and do not participate in dinner table conversations",
            },
            {
                type: "text",
                content:
                    "We now have the world at our fingertips. Information from all over pouring in at lightning speed that leaves us reeling. There is a barrage of knowledge that assaults our senses and very often, this information can be overwhelming. Many psychologists have reported cases of cell phone induced anxiety, stress, and depression.",
            },
            {
                type: "text",
                content:
                    "One of the things that is often overlooked while talking about cell phone addiction is the bad effect that it can have on our productivity levels. Humans have a tendency to put off for later many things that need their immediate attention. This behaviour is called procrastination and all of us have been guilty of it at least once in our lives. This adversely affects our ability to be more enthusiastic about our professional lives. When work is assigned, employees should get to it more readily, with due diligence,",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_friends-studying-technology_gap.webp",
                alt: "Child using phone while charging",
            },
            {
                type: "text",
                content:
                    "But instead, managers complain of the fact that their employees are jumping to their phones every time it beeps. People are so attached to their phones that they check their phones when they feel the slightest vibration. Sometimes they are alerted by phantom or ghost vibrations which occur when they are waiting for a call or text, or just generally waiting for some kind of feedback.",
            },
            {
                type: "text",
                content:
                    "Where youngsters are supposed to do their schoolwork and build good communication skills, we see their eyes glued to their phone screens. When they need to make social relationships, they would prefer to stay at home or within the bounds of a Wi-Fi connection. Ignoring their work, throwing tantrums when they are denied a phone, has far reaching effects that may manifest itself as a bleak future. But technology as we have said, has helped us a great deal. For example, it is because of the internet that you are reading this article, probably on your cell phone.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_Time-and-work-productivity_gap.webp",
                alt: "Group of teenagers using devices",
            },
            {
                type: "text",
                content:
                    "Disconnected from our present reality, we have become over connected to a virtual reality. We care about what strangers on the internet think about our lifestyles, and tailor our social media handles to configure to their expectations. We seem to be losing sight of what is truly important in our lives.",
            },
            {
                type: "text",
                content:
                    "As a people, we need to seriously reconsider our lifestyles. But more than that, we need to relearn how to prioritise our lives. Critical things need to be dealt with before we can spend our leisure time on other things. The ability to organise and prioritise, which seems to be in shortage today, needs to be cultivated once more among us in order to have better, richer lives.",
            },
        ],
    },

    3: {
        id: 3,
        title: "The Great Covid Realisation!",
        author: "Wesley D'Souza",
        date: "May 18, 2020",
        category: "2020",
        image: "/yourhour-website-img/yourhourapp_The-Great-Realisation_gap.webp",
        sections: [
            {
                type: "text",
                content:
                    "The dawn of the quarantine era that arose in the wake of destruction left by the coronavirus has spawned an ocean of articles containing some variation of the phrase “in these trying times”. And though this article, too, shall use this phrase at some point (time really does turn phrases into clichés) we must begin to pay attention to the many wonderful things that have also been happening quietly, but surely. One of them happens to be a popular spoken-word poem that is doing the rounds of the internet. And in times where we might seem to let things go out of focus, it serves as an optimistic reminder that we are both- problem and solution.",
            },
            {
                type: "text",
                content:
                    "The poem called The Great Realisation by @probablytomfoolery on Instagram is the one I am referring to. Disguised as a bed-time tale for children, the poet himself speaks the poem in a soft and kind voice. There is a feeling of calm that washes over you while you listen to the story of a species that is narrated stanza by insightful stanza.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_Happy-Relationship_gap.webp",
                alt: "Young people using phones",
            },
            {
                type: "quote",
                content:
                    "Of all the things that stays with me even now, something that is as striking as it is confounding is the near debilitating control that technology has over us. While conversations and arguments rage over various social media and in the comments sections of different sites, we may have let our conversations with people in real time fade away, let away into background noise. As Tom would say- it's not that nothing’s being said, it’s that the meaning of our words is being watered down. Ironically, I need technology to write this piece and bring it to you. But let’s not dwell on that. To those of us who have it, let us be grateful for every little distraction that takes our fraying niceness away from the bursting point and towards something productive.",
            },
            {
                type: "text",
                content:
                    "It truly is wonderful that people are using this time to rebuild the relationships that they’d let crumble in the hustle and bustle of daily life. Many I know are rejoicing that they get to see more of their parents or children. Amidst the volume of baking and cooking and home workout videos that seem to be pouring in over the internet we see a lot of smiles, a lot of laughter. senses and very often, this information can be overwhelming. Many psychologists have reported cases of cell phone induced anxiety, stress, and depression.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_Humanity_gap.webp",
                alt: "Child using phone while charging",
            },
            {
                type: "text",
                content:
                    "But indeed, being, for all intents and purposes, trapped, really shows us how grateful we ought to be for all that is available to us. But this gratefulness I accept with a great guilt; all the things that we can be grateful for should serve as reminders to us of the unimaginable privilege that we are a product of. In a country where people are walking many hundreds of miles to get back home, I am grateful that I already have a home. For every morsel that I can eat, there are people who make a meal once in two days. And yet my dwindling belief in the goodness of humanity does not die; there are people out there who are taking care of each other. NGO’s and other private institutions have started charities that are working over-time, all hours of the day and night to get essentials to those that are truly vulnerable, while also being exposed to great risk themselves.",
            },
            {
                type: "text",
                content:
                    "A great many have poured in the thought that a lot of lessons are there to be learnt of this pandemic. The time of subtle hints has passed; this disease has, as has been pointed out, exposed an already broken system. The days of subtle allusions to the vices that grip our world have faded and great facades have been torn down to expose the inherent greed that has a choke hold on the world. We see it now, and all its enablers clear as day. But these lessons are for those who have the time to educate themselves. For others, it is water over an upturned pot.",
            },
        ],
    },

    4: {
        id: 4,
        title: "Mindfulness and Productivity!",
        author: "Wesley D'Souza",
        date: "June 21, 2020",
        category: "2020",
        image: "/yourhour-website-img/yourhourapp_multitude-of-options_gap.webp",
        sections: [
            {
                type: "text",
                content:
                    "The esteemed poet, Robert Frost, once wrote, “two roads divulged in a yellow wood…” he was talking, centuries ago, of how we have to make choices everyday of our lives. Today, however, we know that there are not merely two roads; there is a multitude of options and paths available to us. This creates a paradox of choices which in turn leads to us spending an inordinate amount of time trying to decode what our next move ought to be. We often catch ourselves thinking about our family, work, hobbies, dinner, all in the same line of thought. And if you’re not an experienced multitasker, chances are you will be quite worn out by the end of the day.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_meditation_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "text",
                content:
                    "But, not to worry, we have a solution. Indeed, this one has been around for quite some time. But before I introduce to you this solution, I ask you to indulge me. Spiritual gurus and meditation experts have always asked their pupils to choose. Choose what they give their attention to. Of course, they talk in terms of theological beliefs. But it can be extended to our world as well. Yes, there is a world of choices to us. In fact, not making a choice is also a choice, as frustrating as that is. But keep in mind that yes, you can filter what you wish to let in.",
            },
            {
                type: "quote",
                content:
                    "In the world that we live, there is an insurmountable amount of energy that pours in from various sources- the internet, newspapers, whatsapp groups- you name it. But what if I said that there is a way to not let all of this information overwhelm you?",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_qualitatively-productive_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "text",
                content:
                    "The solution we are talking about is Mindfulness. To put it simply, it is the conscious practice of the mind in choosing to focus on one task at a time. and it is a tool that comes in handy when we have a lot of tasks, but we want our output to not just be about quantity, but also about good quality. William James, the father of modern psychology, termed it as “the faculty of voluntarily bringing back a wandering attention, over and over again.” Our minds are often like rebellious children- doing what they are told to abstain from. And it is our job to bring it in line. This can only be done with practice and patience.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_Inner-Peace_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "text",
                content:
                    "There are many ways to build a mindful approach to work. One of the most popular is meditation. In this from of meditation, we focus on our breathing. Breathing becomes the sole, most important activity in that time. But as we pay attention to the inhalation and exhalation of breath from our body, we find that our elbow itches, our neighbour plays music while she gardens, three cars drove by in the space of this minute. Then you suddenly remember that you’re supposed to pay attention to your breathing exercises. This happens in cycles and becomes, what we call Mindfulness. In time, you will find that your attention wanders less and less, and that the proverbial itch, has faded away. The best way to achieve Mindfulness is, and I believe Wendell Berry said it best, “Make a place to sit down. Sit down. Be quiet.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_MultiTasking_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "text",
                content:
                    "There are many benefits to Mindfulness. For one, we become qualitatively productive. The only thing than getting the job done, is getting the job done well. That way, you satisfy your boss, and very importantly, you reassure yourself that you are capable of doing your work very well. This in turn becomes a strong motivator for you to perform well on future tasks. We live in a world that strongly in multitasking. But we should also keep in mind that multitasking is not for everyone; it is known that when asked to multitask, employees perform worse, while also decreasing memory and delivering a massive hit to our general wellbeing.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_Stress-Release_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "text",
                content:
                    "Another benefit of practicing mindfulness is that it can greatly reduce the stress caused by eliminating the need to expend crucial energies on making choices. By thinking of one thing at a time, we arrive at decisions much faster without much furrowing of the brow. We find that we are able to prioritise with greater ease, thus allowing us to complete tasks that demand our attention at once. Our tendency to procrastinate is also done away with.",
            },
            {
                type: "text",
                content:
                    "The best thing about this is that we don’t need any special instruments for it. It’s like a gym workout , minus the heavy lifting. The only thing you need is to sit down, breathe, focus, and become mindful",
            },
        ],
    },

    5: {
        id: 5,
        title:
            "A Review of Colson Whitehead’s Pulitzer Prize-winning novel ‘Nickel Boys’!",
        author: "Wesley D'Souza",
        date: "July 01, 2020",
        category: "2020",
        image: "/yourhour-website-img/yourhourapp_Nickel-Boys_gap.webp",
        sections: [
            {
                type: "text",
                content:
                    "Make a career of humanity,” this is what a two-time Pulitzer winner urges us to do today. In the world in which we live there is no dearth of divisive obstacles. The human mind has categorised and compartmentalized what is up for perception; in its extremes, this categorization has led to some of the most oppressive and exploitative systems of governance. In uncertain times like the one in which we live turn to the voices we trust the most to make sense for us out of the chaos that pervades our world.",
            },
            {
                type: "text",
                content:
                    "When reading The Nickel Boys, a novel set in 1960’s Florida one is brought face-to-face with the grotesque reality of racism and segregation. Elwood Curtis, an ambitious young man, is all set to apply to a local black college, when one tiny, innocent mistake derails his plans for the future and lands him in a correctional facility that promises to make an honest man out of him. But the nightmarish reality of it is that any one who would dare to stand up in the face of a corrupt and degenerate institution would ‘disappear’. An ideal young man- beloved to family, adored by his teachers, thought of in amiable terms by the rest of his peers, Elwood Curtis finds himself, to use the old adage, in the wrong place at the wrong time. One simple actgets him thrown into an institution that treats its inmates with a severe hand; the facadd of z correctional facility is a barely and ill maintained one.",
            },
            {
                type: "quote",
                content:
                    "In clear, eloquent prose, Colson Whitehead presents to us a canvas on which is painted a very difficult painting. Difficult, because of its subject matter. Segregation and racism which was woven into the very fabric of America and other colonies created a breeding ground for contempt and hatred of a single community based on the colour of one's skin. Perhaps it was the freakish nature of the violence that lent itself to the drestruction of a single community that prompts Whitehead to avoid fantastical labnguage; the problems themselves read like something that one could only have imagined. But this was the clear and present reality. The story that we have to stare in the eye is a terrifying one. One inwardly flinches at the clear and brutal descriptions that find themselves into the story.",
            },
            {
                type: "text",
                content:
                    "One finds themselves growing quite fond of the characters that Whitehead moulds with his words. Their develpoment is steady. The book itself is emotive and you are exposed to the emotions of the characters. At some point their emotions become your own. On the other hand you come to despise the other malevolent characters and everything they stand for.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_racism-and-segregation_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "text",
                content:
                    "Books like The Nickel Boys are important when we stand more in danger of repeating history by forgetting it. But now, having brought our attention to it, the book also sensitizes us towards the problems of a communtiy as if they were our own.",
            },
            {
                type: "text",
                content:
                    "The Nickel Boys won the Pulitzer Prize for fiction 2020. This is Colson Whitehead’s secind Pulitzer, the first being for The Uderground Railroad.",
            },
        ],
    },

    6: {
        id: 6,
        title: "Procrastination and Ways to Overcome It!",
        author: "Daksh Haldar",
        date: "June 30, 2019",
        category: "2019",
        image: "/yourhour-website-img/yourhourapp_procastination_gap.webp",
        sections: [
            {
                type: "text",
                content:
                    "Here you are again. Reading an article on how to avoid procrastinating when you probably have a dozen tasks that are calling for your attention. You are the proverbial college student- you have a test to study for, a research paper to submit, and yet, the most interesting thing to you is how you’ve not cleaned your room in ages! And so, off you go on a cleaning spree around your house, cleaning up your desk, tucking away the bed corners, rearranging your bookshelf alphabetically, and sorting out your wardrobe. Then, having exhausted your physical and mental capacities for the day, you have no motivation to contribute towards the completion of your more pressing tasks. You put them off for yet another day.",
            },
            {
                type: "text",
                content:
                    "But what if I told you that you are not alone in this? That there are a billion others (at least) who are doing the same thing as you- procrastinating. You see, procrastination is one of those universal maladies that impedes the forward progression of professional life and everyone experiences it some time or the other. As James Suroweicki wrote in The New Yorker, “surveys show that the vast majority of college students procrastinate, and articles in the literature of procrastination often allude to the author’s own problems with finishing the piece. (This piece will be no exception.)”",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_Pleasure-for-small-time_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "quote",
                content:
                    "But such is the lure of procrastination. We find that what assails our ability to do work is the fact that small distractions give us short bursts of quick pleasure. Completing that article that you’re supposed to write might give you a sense of accomplishment in the end, but in the present moment what is most alluring is being able to browse social media or take up a DIY art project. Humans are largely motivated by the proximity of the reward; the further away a reward is, the more you disregard its value. Behavioural psychologists have called this Hyperbolic discounting. When faced with having to choose between a Hundred Dollars given today or a hundred and ten dollars tomorrow, people often pick the hundred dollars today. But say you extend the condition: a hundred dollars a month from now or a hundred dollars a month and a day from now- people choose the latter. Most people are, as the adage goes, “penny wise, pound foolish”.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_push-away-work_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "text",
                content:
                    "People procrastinate for lots of different reasons. Often trapped in a repetitive cycle, they tend to push the work away, then lose motivation, when the deadline draws nearer, they work for longer under more stress, love faith in their work, then tend to procrastinate further. The fear of failure is another cause for people to procrastinate, and so is perfectionism. “This is the perplexing things about procrastination,” says Suroweicki, “although it seems to involve avoiding unpleasant tasks, indulging in it generally doesn’t make people happy.”",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_looking-for-solution_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "text",
                content:
                    "As easy as it is to make intelligent witticisms about it, the fact remains that procrastination is a problem that propels many individuals to look for a solution, lest it become unmanageable. In fact, that is probably why you are here. Many solutions exist for the same. When talking about writers and artists, one often heard excuse is writers block. This is just another way of saying “I don’t want to do it right now.” But the solution only comes when you get down to sitting and write. Productivity workshops always echo the mantra that Nike immortalised, “Just Do It”. As Picasso once said, “to know what you’re going to draw, you have to begin drawing.”",
            },
            {
                type: "text",
                content:
                    "Procrastination often arises from a muddy thought process. When you don’t know where you’re going, you do not know what path to take to get there. And if you manage to start with your work, you often don’t know where it is going to end. Visualising the end of your work will come in handy here. If you can, draft an outline, frame a timetable, walk your mind through the procedure that you will need to follow to achieve your goals.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_TimeTable_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "text",
                content:
                    "Another effective measure that many productivity enhancers are using is the pomodoro technique. What you do here is you work in short bursts of twenty-five minutes, and then give yourself reward plus a five-minute break. You do this while gradually increasing the amount of time you spend working, until you’re working seamlessly.",
            },
            {
                type: "text",
                content:
                    "You must also keep in mind to do away with other distractions. It is essential that you work from an environment that does not make demands that would in turn lead to you underperforming. Therefore, keep away all gadgets that are not absolutely essential. All other sources of information that are not directly related to work must also be done away with. This includes games, newspapers, and so on. If you feel the pull of these distractions is too strong, you may always put obstacles in the path of you getting access to these distractions. This may range from keeping the distracting objects in a different room, to having them locked away for the duration of the work time.",
            },
            {
                type: "text",
                content:
                    "The problem of procrastination is an eternal one, faced by lay people as well as Nobel prize winners. That is not to say that it is insurmountable. It is only with practice that this can be controlled and it is crucial that we learn to do so. Because, as Annie Dillard says, “ho we spend our days is, of course, how we spend our lives.”",
            },
        ],
    },

    7: {
        id: 7,
        title: "Three Ways to Manage Your Time",
        author: "Daksh Haldar",
        date: "May 14, 2019",
        category: "2019",
        image: "/yourhour-website-img/yourhourapp_Ways-To-Manage-Your-Time_gap.webp",
        sections: [
            {
                type: "text",
                content:
                    "In a world that is obssessed with getting things done, the focus has shifted from having qualitative output to a quantitative one. This massive paradigm shift in career related areas makes a lot of people feel conflicted about the way they see their work. For those that had their hearts set on a certain career, the need for passion is fast becoming redundant, with productivity taking center stage. The world is a lovely place to be, I'm sure, but what do we say to those who feel disillusioned and yet hope to find meaning in their work? There are answers galore, and with strategies presenting themselves at every bend in the road we embarked on a quest to pen down the most effective strategies.",
            },
            {
                type: "text",
                content:
                    "And so the call for time management has echoed like a battle cry across the world. With organisations lobbying for better or reduced work hours, better working conditions, more efficient tools to work with, it seems like time management is the only viable solution to getting things done. And though there is no dearth of strategies to manage your time, we have shortlisted four of the best ways to manage time.",
            },
            {
                type: "heading",
                content: "Make a Timetable!",
            },
            {
                type: "quote",
                content:
                    "One of the chief methods of time management suggested everywhere is one that has been reiterated from our school days, the easiest of them all, and perhaps, therefore, easily ignored. It is a timetable. Our teachers always tell us this when our exams approach so that we don'tfind ourselved pulling all-nighters. But unfortunately, the time it takes to sit down and draw up a schedule makes us procrastinate and further delay this task. In the end, it is yet another task that bites the dust. But people have found that dividing up their day into smaller bite-size work intervals has helped them get through major portions of their work. I think it plays on the psychology of the human mind. With the completion of a task, the mind releases a dose of dopamine to propel us and make us happy. This works in much the same way; when you get through one work interval successfully, you want to do more.",
            },
            {
                type: "text",
                content:
                    "But remember that timetables often turn mundane. The way to get over this is by a crafty use of breaks in your schedule. The Pomodoro Technique, which employs a strategically placed break at the end of a short work cycle, helps the mind focus and breathe.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_TimeTable _gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content:
                    "Remember to prioritise! It's important to know what you're giving your time to!",
            },
            {
                type: "heading",
                content: "Using To-Do Lists!",
            },
            {
                type: "text",
                content:
                    "Making and following a to-do list not only furthers our attempt to complete our work, but also brings into focus the tasks that are waiting our attention. When we have penned down our tasks, it becomes that much simpler to set a time limit to each task, while also making the process of prioritization better and simpler. To-do lists are an efficientway to handle the tasks that need completion",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_To-Do-List_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "To-dos are good for you!",
            },
            {
                type: "heading",
                content: "Cut Out The Noise and Distractions!",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_Distraction_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content:
                    "The secret to increase productivity is to manage your time well!",
            },
            {
                type: "text",
                content:
                    "And here we don'tmean just the noise of traffic on the road or in the hallway. It'sall kinds of traffic from the internal to the external. Do away with distractions that impede your progress. This means, muting that annoying family group, and all other things that are not work related. You must concentrate on work during work hours if you want to get stuff done. If, like the rest of us, you too are working from home, keep in mind to carve out a space for yourself. Read about how to work from home here.",
            },
            {
                type: "text",
                content:
                    "While a distraction now and then is a good thing, it proves to be a hindrance to completing work on time. Therefore, all social obligations are to be slotted into your schedule when you feel you’ve completetd a satisfactory amount of work.",
            },
            {
                type: "text",
                content:
                    "The worlds markets are an increasingly competitive place. Thus, one must always remember to work smarter, instead of harder. Time and energy efficient ways are the key to getting work done. “We live in a culture obssessed with personal productivity. We devour books on getting things done and dream of four-hour workweeks,” says Adam Grant. He believes that we must also change the way in which we think. He suggests attention management. This way you focus on things as and when they come to you and focus on getting them done.",
            },
        ],
    },

    8: {
        id: 8,
        title: "The Office Away From Office",
        author: "Daksh Haldar",
        date: "June 16, 2019",
        category: "2019",
        image:
            "/yourhour-website-img/yourhourapp_work-from-home-and-office_gap.webp",
        sections: [
            {
                type: "text",
                content:
                    "Companies, in the face of this global pandemic, have asked their employees to Work From Home. While these measures are aimed at staunching the spread of the coronavirus, the work does not stop. This, however, seems to be easier said than done. Chances are, if you’re not a freelancer or a WFH veteran, that you find the environment not conducive to work. It is important that you establish certain things in order to be more productive. And, even though we cannot go on living as if nothing’s wrong, we need to put out the work our employers expect from us. Here are a few tips on how to be a good employee and not lose your work ethic while working from home.",
            },
            {
                type: "text",
                content:
                    "And so the call for time management has echoed like a battle cry across the world. With organisations lobbying for better or reduced work hours, better working conditions, more efficient tools to work with, it seems like time management is the only viable solution to getting things done. And though there is no dearth of strategies to manage your time, we have shortlisted four of the best ways to manage time.",
            },
            {
                type: "heading",
                content: "Work Area!",
            },
            {
                type: "quote",
                content:
                    "The atmosphere of a home and an office are very different. To that end, one feels that a corner of your home can be converted into a workspace of sorts. It is crucial that you have a desk where you have all the things that you need. Try to limit the number of times that you get up from your desk to go fetch implements that you need. Which leads us to our next point:",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_Productivity_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content:
                    "It is important to create a healthy working environment while working from home!",
            },
            {
                type: "heading",
                content: "Block Distractions!",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_TimeTable _gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "text",
                content:
                    "As at the office, it is important to create an environment that does not provide easy distractions. So, get away from it all. Try to do away with all the noise of the household as daily life unravels around you as you try to work. Remember: noise is sound that comes at irregular intervals and disturbs us. But if your one of those people who need at least some sort of noise, try to have a dull sound playing in the background. White noise, research has suggested, is conducive to a work environment. It is also important that you establish ground rules with your family or people that you live with. Try to have them treat the situation as if you are really working at the office. Do not get pulled into family drama, or household chores. Dedicate the time to your work. Similarly, try to finish your tasks by the deadline. It is not fair either to you, or your loved ones, that you take your work to the dinner table, which would mean that you have neither proper family time, nor proper work time. a clear distinction of the two will let you have the best of both worlds.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_Distraction-free-work-environment_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content:
                    "Work life encroaching on family time? Remember to create a separation between the two for the best of both worlds!",
            },
            {
                type: "heading",
                content: "Get Organized!",
            },
            {
                type: "text",
                content:
                    "It would do you a lot of good to make a list of all the things that you would need while working from home and keeping them within easy reach. Try to think of all the things that are on your desk at your office, and bring all of them together at your home office.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_Panning-Schedule_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content:
                    "Remember to plan your day’s work so that you meet all the goals that you set!",
            },
            {
                type: "heading",
                content: "Communicate!",
            },
            {
                type: "text",
                content:
                    "When working from home it is crucial to keep in mind that you won’t have your colleagues around to ask them about things all the time. In this respect, it would do a lot of good to first establish what work needs to get done by the end of the day. a call with your employer or your project partner will help you to outline the tasks that need to be dealt with by the end of the day.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_work from-home_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content:
                    "As always, communication is key. Make sure your workmates are on the same page as you!",
            },
            {
                type: "heading",
                content: "Take Breaks!",
            },
            {
                type: "text",
                content:
                    "Research has suggested that when one works in breaks of 25-30 minutes, and then take a break for 5 minutes, work flow becomes smoother, and the employee-more productive. It is not good for the body to remain, neck-bent over a screen and chained to desk without relief. Once in a while, it is important to get up from your desk and take a walk, use the restroom, and listen to something more soothing than your work.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_Take -small-breaks _gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "And when it all gets too much, remember to take a break!",
            },
            {
                type: "text",
                content:
                    "During these times, it is very easy to shrug-off work. Since there is no authority that is constantly overlooking the work you’re doing, it is infinitely easier to say that you’ll do it later. Since you’re essentially in charge of yourself, it is imperative that you take responsibility and do the desired work. Home environments do not easily lend itself to work, and these are but a few things that one could do to work easily from home.",
            },
        ],
    },

    9: {
        id: 9,
        title: `The Difference between "AVERAGE AND SUCCESS"`,
        author: "Daksh Haldar",
        date: "June 16, 2019",
        category: "2019",
        image: "/yourhour-website-img/Youhour_app_Top.webp",
        sections: [
            {
                type: "text",
                content:
                    "The amount of free time, we as humans have now was never the same as before. As primal beings, we used to spend our whole life looking for ways to survive and to keep us and our community safe.",
            },
            {
                type: "text",
                content:
                    "But now, life has become much easier to survive and everything is ready-to-make, we have lots of time and many ways to entertain ourselves and engage ourselves in meaningless activities.The world is at your fingertips",
            },
            {
                type: "text",
                content:
                    "Even the food is delivered to our premises making us more sedentary and less mobile. We are all living vegetables.Even the food is delivered to our premises making us more sedentary and less mobile. We are all living vegetables.",
            },
            {
                type: "heading",
                content: "Make a Timetable!",
            },
            {
                type: "quote",
                content:
                    "We just choose to fill the voids with crappy stuffs like aimlessly scrolling through social media, or doing meetings where isn’t necessary, talking aimlessly to unnecessary people when you have better things to do.",
            },
            {
                type: "text",
                content:
                    "I believe, the only difference between someone stuck and someone making it big is the way he uses his time.Here are some of the ways with which you can get a hold of your free time to be more happy and fulfilled",
            },
            {
                type: "image",
                src: "/yourhour-website-img/Youhour_app_A_Man.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "A Man who Lifts Twice, stays Healthy, Wealthy and Wise!",
            },
            {
                type: "heading",
                content: "Meditate:",
            },
            {
                type: "text",
                content:
                    "If there is only one keystone habit you want to concentrate on and acquire, then I will highly recommend practicing meditation even for as little as 10 minutes a day.",
            },
            {
                type: "text",
                content:
                    "It will make you live in present which is going to bring happiness to you which is the end goal for most of us. It also helps is focusing more on your goals and jitters away distracting habits eventually.",
            },
            {
                type: "heading",
                content: "Exercise:",
            },
            {
                type: "text",
                content:
                    "Age old saying-‘Health is Wealth’. And trust me, it is. It is one of the most important things in the long run. You can work 16-18 hours a day and make your business prosper in 2 years, but soon you are going to be a prey to many diseases.",
            },
            {
                type: "text",
                content:
                    "Then you won’t be able to work even for 2 hours a day. Who is going to manage your business then.Keep a check on your health.",
            },
            {
                type: "text",
                content: "Exercising everyday has a number of benefits including:",
            },
            {
                type: "list",
                items: [
                    "More energy throughout the day.",
                    "Better physique.",
                    "Increased Happiness.",
                    "Increased Happiness.r.",
                ],
            },
            {
                type: "text",
                content: "And Many More.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/Yourhour_app_Aim.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "Aim for the Moon, You may hit the star!",
            },
            {
                type: "heading",
                content: "Starting a Side Business:",
            },
            {
                type: "text",
                content:
                    "Starting a business has never been easier than it is after the advent of the Internet. You can write blogs, start your instagram page or even a youtube channel. There are many more options to choose from. It may take time but it is going to be a hit as there is an audience for everyone these days. You just need to pick your niche and go hard on it. It will soon start making you money and might overtake your salary if you stick long enough with it.",
            },
            {
                type: "heading",
                content: "Reading Books:",
            },
            {
                type: "text",
                content:
                    "Another activity/habit specially recommended by most of the great minds of any generation.As we graduate, most of us give up on learning which is one reason most of us aren’t able to improve much.Books are available on every topic, from currently hot Artificial Intelligence to age old Mediation, from cooking to farming, from money management, home science, from animal rearing to parenthood.You don’t need to get a degree to learn all of this. Nor do you need to pay tuition fees for learning. It is all available in the books.Just grab one which is the most intriguing to you or the one you need the most.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/Yourhour_app_Don't.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "Don't wait for things to settle down. Do it now!",
            },
            {
                type: "heading",
                content: "Learn a new Skill:",
            },
            {
                type: "text",
                content:
                    "Be it learning to play guitar, taking a calligraphy class, taking a cake making class, or even a knitting class, learn a new language, or do something you would like to do. You might have given up on a passion of yours in your school days for studying or some other reason. It is the time to work on it. It is time to try it out. Don’t miss out on it.",
            },
            {
                type: "heading",
                content: "Goal Setting:",
            },
            {
                type: "text",
                content:
                    "One of the best things to do in your leisure time is to set and review your goals.It is a great way to reflect on your progress and it keeps you on track with the end goal. You can start by making weekly, monthly, 6-monthly and annual goals.I personally don’t set any goal for more than one year in the future as it is highly unpredictable to assume the life I will be living 1 year from now.",
            },
            {
                type: "heading",
                content: "Cleaning and Organising Your Place:",
            },
            {
                type: "text",
                content:
                    "Coming back to a clean and organised place after a hard day at work or at college is such a mesmerising feeling.You can just get into the comfy sheets and relax.Cleaning the place can be a fun habit if you play your favourite songs while doing so.It lowers the stress anxiety and fatigue and also helps you defeat the deadly habit of procrastination.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/Yourhour_app_Start.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "Start Now an reap the rewards later!",
            },
            {
                type: "heading",
                content: "Monthly Budget Review",
            },
            {
                type: "text",
                content:
                    "Reviewing your budget if you already have one is a great exercise to save a few hundred bucks.And making a budget in advance creates a psychological barrier which is hard to cross. You will never be in debts. You can also observe and unlearn your bad spending habits.",
            },
            {
                type: "heading",
                content: "Getting Bored:",
            },
            {
                type: "text",
                content:
                    "I tried to make myself clear in the last blog that you can be more creative by getting bored in this ever distracted world.Give it a read if you haven’t already. It will amaze you. It will let you think of your present, past and future, keeping at the core the ways in which you can improve your life.You will start thinking about your choices and how you can better them. This is called Autobiographical thinking explained in the last blog.",
            },
            {
                type: "heading",
                content: "Conclusion:",
            },
            {
                type: "text",
                content:
                    "Now with your time in your hands, explore more to find yourself. Try to find things you like and don’t like. It will be amazing to know that you weren’t doing certain things before which you love to do and you are pretty good at them. If you aren’t able to free your time, use YourHour application on your Smartphones and go nuts. Learn something new, read something old, explore the unexplored and be more fulfilled. What do you people do in your leisure hours? Comment down to tell us. Maybe we can share it with others. Keep sticking with us. Until the next read, See ya!",
            },
        ],
    },

    10: {
        id: 10,
        title: `"YOUNG V/S THE OLD!" Smart Phones Seperating Generations!`,
        author: "Steven Smith",
        date: "September 31, 2020",
        category: "2020",
        image: "/yourhour-website-img/yourhourapp_relationship_gap5_3.webp",
        sections: [
            {
                type: "text",
                content:
                    "Addiction is injurious to health! And while most narcotics damage a person’s Biological wellbeing, Smart Phones attack, point blank to one’s Social wellbeing. But isn’t it an irony that the devices meant to connect us with the world, are in fact, responsible for breaking our ties from our closed ones?",
            },
            {
                type: "text",
                content:
                    "Smart phones have always been seen as the WEAPON OF THE YOUTH, but is it only the young minds being trapped in this dungeon or are the adults the actual ringmasters! Do the youth exploit themselves on their own or are they just the path followers? Are they the assailant or are they the real victims? This drug has influenced the young and the old alike!",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_young_and_old_alike.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "Smart Phones have trapped the YOUNG and the OLD alike!",
            },
            {
                type: "quote",
                content:
                    "In my past blogs I have described what phone addiction is like and how a person slowly becomes an addict to their phones. And this time you are going to be the jury and judge for yourself whether, your Relationship with your phone is affecting your REAL-LIFE BONDS?",
            },

            {
                type: "heading",
                content: "Teenage: The Age of the Lost!",
            },
            {
                type: "text",
                content:
                    "Almost a majority of mobile phone users are teenagers. And as a proven fact they all waste a huge amount of their productive time on a list of useless activities. And hitting the top rank in that list is their cell phone with the added blessing of low rate internet facilities!",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_teenager_the_lost_age.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "Teenage is the time to build- either CAREER or ADDICTION!",
            },
            {
                type: "text",
                content:
                    "The favourite pass time of any teenager is to browse through their phones. Staring down at the posts, comparing stuffs, snapchatting each other, waking up early in the morning just to maintain their streaks…. The list goes on and on and on. They prefer to ignore than being ignored and so they pretend to be busy whenever they are alone. They love to tag their friends on memes but remain unaware of their surroundings. They do listen to people around but it’s just like a music system surround! And this incomplete attention leads to reduced retention!",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_teenage_phone_addiction.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content:
                    "Maybe we have failed as humans to develop connections. athst's why our generations depend for it on PHONES!",
            },
            {
                type: "text",
                content:
                    "A cherry to the top, these pass times get converted into more dangerous obsessions like nomophobia or fear of being phoneless! Also, visualising life through social media often lets depression crawl in. And this mental stress usually gets reflected upon family. They are the ones who eventually face our ignorance, our involvement in our own world makes us detached from them, and it definitely affects the closeness of our relationships. We are all busy people and with growing aspects of life one hardly is able to find quality time anyways. And this engrossment into a virtual world makes us fall behind in our real lives!",
            },
            {
                type: "heading",
                content: "Parents: The Path Leaders!",
            },
            {
                type: "text",
                content:
                    "If it were a time 10 years before, we might have overlooked the fact that our parents too are mobile phone addicts. But today, with the young generation getting all tech savvy, how could their parents lag behind in the race?",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_parents_becoming_phone_addicts.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content:
                    "What more a child need from their parents than their TIME and ATTENTION?",
            },
            {
                type: "text",
                content:
                    "The modern age parents are more addicted to their phones then their children. There was a time when the entire family used to gather in the living area and together watch their favourite shows on the television. But now the entire family does gather but to use their phones together. With all the attractive apps and easy to use interfaces, it is more interesting and exciting for our parents to indulge and enjoy these rare treasures.",
            },
            {
                type: "text",
                content:
                    "This has caused a greater addiction amongst the adult generation than the teenagers. We can see ample cases of technoference- an interference by technology! Parents tend to have a greater relationship with their friends on social media than their own child. e child might be needing company but who can be heard over the earphones? This has developed a great communication gap amongst the generations and paved the way for the child to feeling lonely, unheard and left out. Ultimately, these insecurities result in children finding adverse ways to fill in the gaps, becoming either drug addicts or worse- Phone Addicts!",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhourapp_growing_digital_gap.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content:
                    "Alas! Phones have suceeded in building gaps in relationship rather than bridging them!",
            },
            {
                type: "text",
                content: `For this generations and the ones to come, these gadgets would always continue to create a SOCIAL DIVIDE amongst families. We have all lost our quality times with friends and family to these devices, which have cast a strong spell on us. And it would be not so far a day when "FAMILIES" would be strangers living under the same roof!`,
            },
            {
                type: "text",
                content:
                    "It is need of the hour to have some handy help to get rid of this addiction and YourHour App is that perfect solution. With exciting features to help you keep Your Time in Your Hand, the YourHour app is a complete digital solution for detoxification of your phone addiction. Let's take our steps towards being SMART USERS of our phones and not just owners of SMART PHONES!",
            },
        ],
    },

    11: {
        id: 11,
        title: `"MOBILE ADDICTION" - The Show Behind!`,
        author: "Steven Smith",
        date: "September 31, 2020",
        category: "2020",
        image: "/yourhour-website-img/yourhour_app_stages_header.webp",
        sections: [
            {
                type: "text",
                content:
                    "It is often said, “Change is the inevitable truth”. Things change, situations change and people change. It spares no one. And this change never happens overnight. Like one day you suddenly wake up and, hola! You are a changed being! No that happens only on telenovelas. But in real life, all changes have a long end process behind them.",
            },
            {
                type: "text",
                content:
                    "And so is the process of being a Cell Phone Addict! We all have this general idea of what “addiction to phone” means, but how do we know we are an addict? When do we realise that? Does a fairy come down all the way from heaven and speak the magic words to us? Or is there a whole lot of show going on behind the veil, which we need to understand?",
            },
            {
                type: "image",
                src: "/yourhour-website-img/YourHour_app_NewDrug.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "Phone Addiction, the DRAIN of BRAIN!",
            },
            {
                type: "quote",
                content:
                    "In my last blog, we discussed upon Phone Addiction – the new Drug! And in this one we would focus on the mechanism of becoming a phone addict. Addiction, like any other process, occurs in stages. And like any other drug, mobile phone addicts too pass through all of these. So, let’s start!",
            },
            {
                type: "heading",
                content: "Stage 1: CRAVER",
            },
            {
                type: "text",
                content:
                    "Craving means to long for something and that’s what a craver does. This is the start flag to the addiction process. Once you clear this check post, you are in a greater mess. This is the point where everything seems normal. You are still a normal user and are able to effortlessly manage your life and your phone in a balanced way. But slowly you crave. You want more of your phone, everywhere. You miss it. You regret leaving it at home. You find it more interesting than get-togethers and even shopping! You crave for it like a small child craving for a toy! Buddy, believe me, if you fall for this there is no turning back!",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhour_app_image1.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "Stage 2: HABITUAL",
            },
            {
                type: "text",
                content:
                    "Habit. A very deadly word if you have a ‘bad’ one. The most interesting thing about habits is that good ones, take a long time to cultivate but these evil, nasty ones, are so damn fast! And so is ‘mobile addiction’. You won’t realize when it happened, but your cravings slowly form a habit. Your ‘want’ for the phone now becomes your ‘need’, your craving turns into something you do on a regular basis. You wake up and check your phone and sleep after kissing it goodnight. Just like you brush, bathe, eat and sleep, your phone too, becomes your routine! And as said ‘Habits Die Hard!’",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhour_app_habitual.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content:
                    "This little BUDDY has become a part of your routine affecting your ACTUAL ROUTINE!",
            },
            {
                type: "heading",
                content: "Stage 3: DEPENDENT",
            },
            {
                type: "text",
                content:
                    "The venom now starts to show its colors. Slowly you become dependent on your phone. You cannot do a thing without it. Whether you want to talk, play or read your first choice is your phone. This little poison becomes your best pal. You chose its company even at meals, in the washroom, at movies or tours! It is like a doorway for you, out of your life. A window from where you helplessly just stare at the moments slip by!",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhour_app_dependent2.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "The VENOM of DEPENDENCY starts flowing through your veins!",
            },
            {
                type: "heading",
                content: "Stage 4: OBSESSED",
            },
            {
                type: "text",
                content:
                    "Now you actually start enjoying this dependency. In fact, you become greatly obsessed with your device. It becomes so hard to even keep it down. You go on doing your stuff in it, without blinking an eye. And I mean it, literally. You forget to blink. You forget to eat. You are removed from your daily life processes. You lose productivity. You lose the will to do new things, try new stuff. All you want is your phone. All you find interesting is your phone. Although you won’t do any real work. You would just scroll down the feeds, or watch movies and videos, or play games, or stare at dresses you don’t even want to purchase! But it’s always you and your phone!",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhour_app_image_obsessed.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content:
                    "Your OBSESSION with your phone makes you do INSANE things, even if it involves HURTING your own self!",
            },
            {
                type: "heading",
                content: "Stage 5: ADDICTED",
            },
            {
                type: "text",
                content:
                    "What could be next? A stage where all is blur……where you are just a puppet not knowing what went wrong. You now have a sense that your phone has been a devil in disguise all this while, but even then you are unable to give up on it. You want a break-up, but your mind is all consumed in your cell phone to be ready do it. And here is when my friend you realize, YOU HAVE BECOME A PHONE ADDICT!",
            },
            {
                type: "image",
                src: "/yourhour-website-img/yourhour_app_image_addicted2.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "And sadly your PHONE is your BOSS and YOU are the SLAVE!",
            },
            {
                type: "text",
                content:
                    "All these stages are hairline apart. And maybe you identify yourself with more than one stage at a time. Maybe you are at the transition between two stages. Maybe you are at the last stage, or maybe you have just started on the path to Addiction! But my friend, you need to acknowledge this and accept this ASAP! Or else the return is going to be tough.",
            },
            {
                type: "text",
                content:
                    "Being this said, I would love to recommend you an amazingly useful app that would help you know exactly, at which stage you are and help you get out of it in a fun and easy way. No app blocks, no alarms, and buzzers. This app is just that FRIEND, which would be there with you and guide you until you are finally detoxed! It is the YourHour App – placing Your Time in Your Hand! Try it out, it really works!",
            },
            {
                type: "text",
                content:
                    "With more exciting features coming across to help you keep Your Time in Your Hand, the YourHour app is a complete digital solution for detoxification of your phone addiction. Let's take our steps towards being SMART USERS of our phones and not just owners of SMART PHONES!",
            },
        ],
    },

    12: {
        id: 12,
        title: '"BOREDOM = CREATIVITY" The Art Of Doing Nothing!',
        author: "Steven Smith",
        date: "September 31, 2020",
        category: "2020",
        image: "/yourhour-website-img/YourHour_app_Boredom_Top.webp",
        sections: [
            {
                type: "text",
                content:
                    "Do you remember doing nothing since the advent of Smartphones. I don’t. And doing nothing include staring at a wall, or the clock, or anything which requires minimum brain effort use for an elongated period.",
            },
            {
                type: "text",
                content:
                    "Through Smartphones, you can talk to anyone anytime and from anywhere, can order food online, can book a cab, can learn something online yet there are two faces of a coin and we now need to understand about the dark side of these ‘smartphones’ to use them in the most productive way.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/YourHour_app_Bordom1.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "Altruistic Efforts through the act of Blood Donation!",
            },
            {
                type: "quote",
                content:
                    "Mobile phones are a great facilitator in this era but they also have a downside which lately has been in the limelight. One important downside being that we have forgotten getting bored. We have made it our habit to get a constant stimulus from swiping and scrolling the feeds and just going from one post to another and then one app to another. How is it degrading our creativity will be answered in this blog post.",
            },
            {
                type: "heading",
                content: "What is Boredom?",
            },
            {
                type: "text",
                content: "Things which promote boredom:",
            },
            {
                type: "list",
                items: [
                    "Walking on the same path",
                    "Doing laundry",
                    "Cooking the same food often",
                    "Writing the same thing repeatedly",
                    "Writing the same thing repeatedly",
                ],
            },
            {
                type: "text",
                content: `The list is endless. Google -‘Getting bored the right way’`,
            },
            {
                type: "image",
                src: "/yourhour-website-img/YourHour_app_Boredom2.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content:
                    "In the absence of any Fun thing, kids invent their own fun with creative thinking",
            },
            {
                type: "heading",
                content: "How is Smartphone a Roadblock in our creativity?",
            },
            {
                type: "text",
                content:
                    "It is our primal habit to keep our brain active. From the days of the earliest humans ,this trait is observed as they always used to look for ways to survive by looking for prey and predators. We get very uncomfortable when we are not using our brains too much and this trait has been leveraged by engineers of the different social-media platforms to increase traffic.",
            },
            {
                type: "text",
                content:
                    "This primal instinct of shifting our focus is helpful to social-media apps as they keep on engaging us with new content to focus on and we keep on shifting our focus making it a hard habit to move away from..",
            },
            {
                type: "text",
                content:
                    "Neuroscientists throughout the world condemn multi-tasking. What people think is that while multitasking, they are doing multiple things at once. But in reality, they are just rapidly shifting their focus from one place to another and depleting their neuro-resources, which is not available in abundance, by-the-way.",
            },
            {
                type: "image",
                src: "/yourhour-website-img/YourHour_app_Boredom_last.webp",
                alt: "Meditation at sunset",
            },
            {
                type: "heading",
                content: "This is what Autobiographical thinking must look like",
            },
            {
                type: "text",
                content:
                    "According to one study, our attention span at work has depleted by about 4 times in the last one decade. Now, don’t panic. The harsh truth has been spoken and now is the time to bring back the creativity but:",
            },
            {
                type: "text",
                content:
                    "Then you won’t be able to work even for 2 hours a day. Who is going to manage your business then.Keep a check on your health.",
            },
            {
                type: "text",
                content: "Exercising everyday has a number of benefits including:",
            },
            {
                type: "heading",
                content: "How can boredom bring back Creativity?",
            },
            {
                type: "text",
                content:
                    "Even though, this state of boredom is agonising, it has its own benefits like our mind looks for ways to concentrate on things which are easily available.",
            },
            {
                type: "text",
                content:
                    "In an experiment, people were divided into two groups. Group A was asked to copy the entries from a phonebook onto a page.",
            },
            {
                type: "text",
                content:
                    "Group B wasn’t given any task. After this boring task, members of both the groups were asked to give ideas as to what can be done with cups. In any situation, The people of Group A performed much better and gave more ideas than Group B.!",
            },
            {
                type: "text",
                content:
                    "Boredom researcher Dr Sandi Mann says, “Once you start daydreaming and allow your mind to really wander, you start thinking a little bit beyond the conscious, little bit into the subconscious which allows, sort of, different connections to take place.”",
            },
            {
                type: "text",
                content:
                    "Basically, doing mundane tasks makes our mind wander and switch into its ‘Default Mode Network’.",
            },
            {
                type: "heading",
                content: "Default Mode:",
            },
            {
                type: "text",
                content:
                    "It is the state of our mind when we think about things without actually being intentional of the subject on which we are pondering. While in this default mode, our brain basically performs these tasks:",
            },
            {
                type: "heading",
                content: "1. Autobiographical Thinking",
            },
            {
                type: "heading",
                content: "1. Starting a Side Business:",
            },
            {
                type: "text",
                content:
                    "While our mind is in this default mode, we usually get the time to think about what we are doing,how we are doing, how can we improve our efficiency, and even of our goals and the ways to achieve them. This is important as we start thinking of how long life is and we understand how doing things with micro results in focus is not worth it and the effect of others opinions on our results fade away.",
            },
            {
                type: "heading",
                content: "2. Altruistic and Prosocial efforts:",
            },
            {
                type: "text",
                content:
                    "It is doing things for the society while being selfless. In a way, even hurting yourself to be good towards the society becomes an option. Blood donation is a prime example. Most people who donate blood are away from the Smartphones. And since they don’t have anything better to do, the idea of donating blood takes over. Charity also works the same way.",
            },
            {
                type: "heading",
                content: "3. Fresh Ideas:",
            },
            {
                type: "text",
                content: `Adrian Savage, an editor at the online life coach site, www.lifehack.org. states, "Boredom is nearly always essential to creativity. It isn't true that creativity is mostly sparked by having a specific problem to be solved. It's far more likely to arise because the person is bored with the way something has been done a thousand times before and wants to try something new. Boredom stimulates the search for better ways to do things like nothing else does." That Million dollar idea which you haven’t received from the Divine source yet is waiting for you to get bored. Try it for a Million dollars, people.`,
            },
            {
                type: "heading",
                content: "Get Bored To Make Decisions:",
            },
            {
                type: "text",
                content:
                    "When we are bored, we tend to wander in our thoughts, towards the things our mind thinks are important. If you have had a bad fight with your girlfriend and it is in the back of the mind then when you are bored, like while going to bed, your brain starts to focus on what to do in this relationship. Whether you want to be with your significant other or not (bonus tip: pick this one). How you can improve your emotional spillage? And it even helps us to make decisions relating to our job, career, kids, food, movies etc. It makes us think intensely on important things. When we get bored, we do the real thinking. We doubt our decisions and it is very important as most of our decisions are bad. Really Bad.",
            },
            {
                type: "heading",
                content: "Conclusion:",
            },
            {
                type: "text",
                content:
                    "Now that we have already bought ourselves time by using YourHour application, why not use it judiciously to get bored?",
            },
            {
                type: "text",
                content:
                    "Smartphones have decreased our creativity as we are spending more time scrolling through feed than we spend getting bored and, maybe, we need to look back and relax a bit and start watching the clock tick for an hour. And if someone asks you, “What are you doing?’, you can say, “I am getting bored.”, and share this article with them.",
            },
            {
                type: "text",
                content:
                    "When was the last time you were bored? Comment down below.Till the next blog. Enjoy your Time. Cheers!",
            },
        ],
    },
    13: {
        id: 13,
        title: "What Is Digital Wellbeing? 5 Powerful Habits to Stop Doomscrolling",
        author: "Nikhil Chourasiya",
        date: "December 16, 2026",
        category: "2026",
        image: "/yourhour-website-img/blog/digital_wellbeing_5_powerful_habits.webp",
        description: "What is digital wellbeing? Learn 5 powerful habits to stop doomscrolling, cut screen time and break free from phone addiction, one scroll at a time.",
        keywords: ["Digital Wellbeing", "Doomscrolling", "Digital Detox", "Screen Time Tracker", "Social Media Detox", "Limit Screen Time", "Block Distracting Apps", "How to Reduce Screen Time", "How to Reduce Phone Addiction"],
        sections: [
            {"type":"text","content":"It’s 11:30 PM. You promised yourself one quick look at your notifications. Now it’s 1:00 AM and you are deep into a stranger’s kitchen renovation, learning what a celebrity ate for breakfast, you’ve learned three ways to fold a fitted sheet, and you’re somehow in a comment war over whether cereal counts as soup. And the worst part? You don\u0027t even remember why you unlocked your phone in the first place."},
            {"type":"text","content":"Sound familiar? That’s exactly what digital wellbeing is about fixing."},
            {"type":"text","content":"We\u0027ve all been there. One minute you\u0027re checking Instagram, the next you\u0027re deep into an endless stream of Reels, YouTube Shorts, memes, breaking news and random videos you never planned to watch."},
            {"type":"text","content":"Welcome to the world of doomscrolling!"},
            {"type":"text","content":"You don’t need to quit your phone, delete every social media app, become someone who replies to messages three business days later, move to a mountain, or hide your charger in the freezer (yes, people try). You need digital wellbeing. It’s about building a healthier relationship with technology—one where you control your digital habits instead of letting them control your day."},
            {"type":"text","content":"So, what does digital wellbeing really mean, why is doomscrolling so difficult to stop, and what can you do about it? Let\u0027s get into it."},
            {"type":"heading","content":"What Is Digital Wellbeing?"},
            {"type":"text","content":"Digital wellbeing means using technology on your terms, so your phone supports your mental, physical and emotional wellbeing. It isn’t anti-technology. It’s pro-you."},
            {"type":"text","content":"Think about it: your phone helps you study, work, stay connected, learn new things and relax. It can make life easier in countless ways. But when checking notifications becomes automatic, scrolling eats into your sleep, or you struggle to focus without reaching for your phone, your digital habits may need a little attention."},
            {"type":"text","content":"Picture your phone as a brilliant employee who slowly started running the company. Digital wellbeing is you taking your desk back. It rests on four simple things:"},
            {"type":"list","items":["Awareness: knowing where your hours really go.","Intention: opening an app because you chose to, not because your thumb got bored.","Boundaries: limits on the apps and moments that take more than they give.","Balance: enough offline life that your phone stays a tool, not the whole show."]},
            {"type":"text","content":"The goal isn\u0027t to use your phone as little as possible. It\u0027s to use it more intentionally."},
            {"type":"text","content":"For example:"},
            {"type":"list","items":["Watching a tutorial to learn something new? That\u0027s purposeful use.","Calling a friend you haven\u0027t spoken to in months? That\u0027s a meaningful connection.","Opening Instagram for a quick break and emerging 45 minutes later without remembering what you watched? That\u0027s a habit worth examining."]},
            {"type":"text","content":"Digital wellbeing is about finding the balance."},
            {"type":"image","src":"/yourhour-website-img/blog/digital-wellbeing-pillars.webp","alt":"Four pillars of digital wellbeing"},
            {"type":"heading","content":"Why You Can’t Just “Stop Scrolling” (It’s Not a Willpower Problem)"},
            {"type":"text","content":"If you’ve ever said “okay, last video” only for another video to appear, you know exactly what I mean. There\u0027s always something new to watch, read, or react to. Before you know it, your planned five-minute break has become a full-blown scrolling session."},
            {"type":"text","content":"This behaviour is often called doomscrolling—the habit of continuously consuming negative, distressing or overwhelming online content, even when it leaves you feeling worse."},
            {"type":"text","content":"But why do we keep doing it?"},
            {"type":"text","content":"Here\u0027s the plot twist: you were up against a team of very smart people whose job is to make stopping hard. Many digital platforms use personalised feeds, autoplay, and continuous scrolling. These features make it easy to move from one piece of content to the next without making a conscious decision to continue."},
            {"type":"image","src":"/yourhour-website-img/blog/doomscrolling-loop.webp","alt":"Doomscrolling - Block Distracting Apps"},
            {"type":"text","content":"The numbers show how big this is:"},
            {"type":"list","items":["Indians spent about 1.23 trillion hours on their phones in 2025, up 9% on the year before, according to EY’s 2026 media and entertainment report. EY puts that at roughly 5.8 hours a day per active smartphone user, with 59% of phone time going to media and entertainment, including social media.","At that pace you’d clock more than 2,000 hours a year, which is over 83 full 24-hour days. Every year.","Checking is rarely a decision. Deloitte’s latest consumer trends study found that 82% of people check their smartphone at least 10 times a day, and more than a third check it 50 times or more, as The Irish Times reported in November 2026.","Doomscrolling is already common among students. A 2026 study of 390 Indian university students found that 87.8% showed mild doomscrolling tendencies, as reported by SA News."],"links":[{"text":"EY’s 2026 media and entertainment report","href":"https://www.ey.com/content/dam/ey-unified-site/ey-com/en-in/insights/media-entertainment/2026/03/ey-stories-scale-and-impact-un-locking-indias-media-and-entertainment-economy.pdf"},{"text":"The Irish Times reported in November 2026","href":"https://www.irishtimes.com/technology/consumer-tech/2026/11/19/spending-too-much-time-on-your-phone-heres-how-to-break-free-and-why-you-should/"},{"text":"as reported by SA News","href":"https://sanews.in/psychology-of-scrolling/"}]},
            {"type":"text","content":"Then add the design. Infinite scroll has no bottom of the page. Auto-play serves the next clip before you decide to leave. And our brains tend to notice bad news first, so a feed full of alarming headlines keeps us scanning for what’s next. A 2026 review also flagged low tolerance for uncertainty as a risk factor for doomscrolling, that nagging “what if something important just happened?” feeling that makes you refresh one more time. That’s doomscrolling.","links":[{"text":"2026 review","href":"https://sanews.in/psychology-of-scrolling/"}]},
            {"type":"text","content":"So no, it isn’t a character flaw. It’s a design problem, and the fix is also design: set things up so the healthy choice becomes the easy one. Here’s how."},
            {"type":"sectionHeading","content":"5 Powerful Habits to Improve Your Digital Wellbeing"},
            {"type":"text","content":"You don\u0027t need a complicated routine or a dramatic digital detox. Start by making your everyday phone habits a little more intentional."},
            {"type":"minorHeading","content":"1. Track Your Screen Time Before Trying to Reduce It"},
            {"type":"text","content":"Before you change anything, play a quick game. Guess your daily screen time, most-used apps and how often you pick up your device, write it down, then check it on a screen time tracker. Fair warning: the gap can be humbling. Most of us read the number and mutter something unprintable. Good screen time management starts with understanding your usage patterns. Once you know which apps consume most of your time, you can make more informed decisions about where to set limits."},
            {"type":"text","content":"You might discover that:"},
            {"type":"list","items":["Instagram takes up more time than you expected.","YouTube is your go-to whenever you\u0027re bored.","You check WhatsApp even when there are no new messages.","Your phone is the first thing you reach for in the morning."]},
            {"type":"text","content":"Don\u0027t judge yourself based on the numbers. Use them as a starting point."},
            {"type":"text","content":"Track three things for a week: your total daily time, your top three time-drainers and the hours when you scroll the most (hello, 11:30 PM). That’s the data you need for how to reduce screen time without guessing."},
            {"type":"text","content":"Try this: screenshot your number today and again in a week. Watching it move is more motivating than any pep talk."},
            {"type":"text","content":"Remember, time spent working, studying or creating isn\u0027t the same as mindless scrolling. Look at the purpose behind your usage, not just the total number."},
            {"type":"minorHeading","content":"2. Make Your Phone Less Tempting"},
            {"type":"text","content":"Here\u0027s a simple question: how many times do you unlock your phone because you genuinely need something, and how many times do you unlock it simply because it\u0027s there?"},
            {"type":"text","content":"Small changes to your phone\u0027s appearance and settings can make a surprising difference."},
            {"type":"text","content":"Try these:"},
            {"type":"list","items":["Turn on grayscale: Switching your screen from bright colours to black and white takes away some of the visual reward and makes your screen less visually stimulating.","Switch off unnecessary notifications: Keep alerts for people and apps that genuinely need your attention.","Remove notification badges: Those little red circles can make you feel like something needs checking immediately.","Move distracting apps: Put social media apps away from your home screen.","Use Focus Mode: Silence distracting apps when you\u0027re studying, working or spending time with people."]},
            {"type":"text","content":"You don\u0027t need to make your phone boring. Just make it a little less demanding."},
            {"type":"minorHeading","content":"3. Stop Scrolling Automatically. Start Scrolling Intentionally."},
            {"type":"text","content":"Before opening an app, pause for a moment and ask yourself:"},
            {"type":"text","content":"\"Why am I opening this app right now?\""},
            {"type":"text","content":"Are you checking an important message? Looking for something specific? Taking a planned break? Or are you simply bored?"},
            {"type":"text","content":"That small pause can help you recognise automatic behaviour. Think of it as a mini social media detox. You don\u0027t have to disappear from Instagram or YouTube; just give yourself a little more control over when and why you use them."},
            {"type":"text","content":"You can also try:"},
            {"type":"list","items":["Setting a specific purpose before opening an app.","Using a timer for recreational scrolling.","Avoiding social media during work or study sessions.","Taking a short break before opening another video.","Leaving an app once you\u0027ve done what you originally intended."]},
            {"type":"text","content":"And here\u0027s a useful trick: don\u0027t rely on willpower alone. If you know you tend to open Instagram whenever you get stuck on a task, keep your phone out of reach while you work."},
            {"type":"text","content":"Make the habit harder to repeat, rather than expecting yourself to resist it every single time."},
            {"type":"minorHeading","content":"4. Create Phone-Free Moments (How to Reduce Phone Addiction)"},
            {"type":"text","content":"You don\u0027t need to be available to your phone every minute. Start by creating a few spaces in your day where your phone doesn\u0027t get to be the centre of attention."},
            {"type":"text","content":"Here’s how to reduce phone addiction:"},
            {"type":"list","items":["During meals: Enjoy your food without checking notifications between bites.","Before bedtime: Avoid scrolling just before you sleep.","After waking up: Give yourself a few minutes before reaching for your phone.","During conversations: Keep your phone aside when spending time with someone.","While studying or working: Keep your device away unless you need it for the task."]},
            {"type":"text","content":"One particularly useful habit is charging your phone away from your bed. It makes late-night scrolling less convenient and helps you avoid starting the day with a notification marathon."},
            {"type":"text","content":"And don\u0027t just remove the habit—replace it."},
            {"type":"text","content":"Read a few pages, go for a walk, listen to music, stretch, or simply sit without needing to consume something. Your brain deserves a break from constant input."},
            {"type":"minorHeading","content":"5. Limit Screen Time Without Giving Up Your Favourite Apps"},
            {"type":"text","content":"Let\u0027s be realistic. You probably aren\u0027t going to delete Instagram, YouTube, WhatsApp, and every other app you use."},
            {"type":"text","content":"And you don\u0027t have to. You don’t need a full social media detox to see a difference."},
            {"type":"text","content":"The aim is to make your phone work better for you. Start by setting realistic limits on the apps that distract you most. It’s one of the simplest ways to limit screen time."},
            {"type":"text","content":"For example:"},
            {"type":"list","items":["Reduce recreational Instagram use gradually.","Set a daily limit for short-form video apps.","Schedule specific times to check social media.","Use app-blocking features to block distracting apps during study or work sessions.","Review your usage every week and adjust your limits."]},
            {"type":"text","content":"If you spend three hours scrolling every evening, don\u0027t expect yourself to suddenly stop after 15 minutes. Start with a manageable reduction and build from there."},
            {"type":"text","content":"Consistency matters more than perfection."},
            {"type":"sectionHeading","content":"Can A Digital Wellbeing App Help With Your Digital Detox?"},
            {"type":"text","content":"A good digital detox app can help you track usage, manage distracting apps and build healthier smartphone habits without asking you to give up technology altogether."},
            {"type":"text","content":"Sometimes, knowing you should spend less time on your phone isn\u0027t enough. You need a little help putting that intention into practice."},
            {"type":"text","content":"That\u0027s where screen time tracking and app How to Reduce Screen Time App Blocking screen time tracker management tools can help."},
            {"type":"text","content":"Here are a few options worth exploring:"},
            {"type":"minorHeading","content":"1. Digital Wellbeing (Android)"},
            {"type":"text","content":"Android\u0027s built-in Digital Wellbeing tools help you understand how you use your phone. You can check screen time, set app timers, and use features such as Focus Mode to reduce distractions."},
            {"type":"minorHeading","content":"2. Screen Time (Apple)"},
            {"type":"text","content":"Apple\u0027s Screen Time gives iPhone users insights into app and website usage. You can set limits, schedule downtime and manage notifications and restrictions."},
            {"type":"minorHeading","content":"3. StayFree"},
            {"type":"text","content":"StayFree is a screen-time tracking app that helps you understand your phone usage, monitor app activity and set limits for distracting apps."},
            {"type":"minorHeading","content":"4. AppBlock"},
            {"type":"text","content":"AppBlock helps you block distracting apps and websites during particular periods. It\u0027s useful when you want fewer distractions while studying, working or following a routine."},
            {"type":"minorHeading","content":"5. YourHour"},
            {"type":"text","content":"If you want a more detailed understanding of your phone habits, YourHour is another option to explore. It helps you track screen time, understand app usage patterns and set limits to manage distractions. Features such as app blocking and usage insights can help you become more aware of where your time goes and take practical steps towards healthier digital habits."},
            {"type":"text","content":"Whether you choose a screen time tracker, a focus app or a built-in feature, the best tool is the one that fits your routine."},
            {"type":"sectionHeading","content":"Quick Digital Detox Tips: A 10-Minute Challenge"},
            {"type":"text","content":"Want to start today? Here\u0027s a small challenge. It takes just 10 minutes to set up."},
            {"type":"list","items":["Check your screen-time report.","Identify your three most distracting apps.","Turn off unnecessary notifications.","Move distracting apps away from your home screen.","Set a realistic limit for one app.","Decide on one phone-free moment in your day.","Keep your phone away during your next focused work or study session."]},
            {"type":"text","content":"That\u0027s it. No complicated rules. No need to delete your favourite apps."},
            {"type":"text","content":"Try following these habits for seven days and notice what changes. You may find that you\u0027re checking your phone less often, getting more focused time or simply feeling more in control of your day."},
            {"type":"sectionHeading","content":"Your Phone Should Be a Tool, Not Your Routine"},
            {"type":"text","content":"Technology isn\u0027t the enemy. Your phone can help you learn, connect, work, create and enjoy your favourite content. The problem begins when using it becomes automatic and starts taking time away from the things that matter to you."},
            {"type":"text","content":"You don\u0027t need to disappear from the digital world to find balance. Start by noticing your habits, making a few small changes and choosing when to be online."},
            {"type":"text","content":"Because digital wellbeing isn\u0027t about spending your life away from your screen."},
            {"type":"text","content":"It\u0027s about making sure you don\u0027t spend your life staring at one."},
        ],
    },
    14: {
        id: 14,
        title: "Dopamine Detox Beginner’s Guide: A Practical 7-Day Plan",
        author: "Rahul Purswani",
        date: "December 17, 2026",
        category: "2026",
        image: "/yourhour-website-img/blog/dopamine_detox_a_7_day_reset_plan.webp",
        description: "Discover what a dopamine detox really means and follow a practical 7-day plan to break unhealthy habits, reduce screen time and regain focus.",
        keywords: ["Dopamine Detox","Digital Detox","Digital Detox Tips","Digital Wellbeing App","Focus App","Social Media Detox","How to reduce phone addiction","How to reduce screen time"],
        sections: [
            {"type":"text","content":"Be honest. The last time you stood in a lift, did you watch the numbers climb like a normal human, or did your phone leap into your hand for those eleven seconds?"},
            {"type":"text","content":"If it’s the second one, welcome. You’re in a very large company. And you’ve probably already heard that the cure is a “dopamine detox,” usually demonstrated by someone who stares at a wall for three hours and calls it growth."},
            {"type":"text","content":"You\u0027ve probably heard people talk about taking a break from instant gratification, avoiding social media or giving up their favourite activities for a few days. But is a dopamine detox really about avoiding pleasure?"},
            {"type":"text","content":"Let\u0027s look at the science, separate the popular claims from reality, and try a practical seven-day experiment that doesn\u0027t require you to disappear from the internet or give up everything you enjoy."},
            {"type":"heading","content":"What Is a Dopamine Detox? (And What It Isn’t)"},
            {"type":"text","content":"A dopamine detox is a short, planned break from habits that give you instant, effortless rewards, such as scrolling, binge-watching or constant snacking, so you can get back in control of them."},
            {"type":"text","content":"Here’s the plot twist: it doesn’t lower your dopamine. You can’t flush dopamine out of your brain like a bad smoothie."},
            {"type":"text","content":"Dopamine is a naturally produced chemical messenger that plays an important role in motivation, learning, movement and reward processing. It isn\u0027t a toxin that accumulates in your brain because you\u0027ve watched too many reels."},
            {"type":"text","content":"Dr. Cameron Sepah, the psychiatrist who popularised the idea and a clinical professor at UCSF, told Live Science that the goal is not to reduce dopamine or change the brain. A Harvard Health article goes further and says the original idea has very little to do with either fasting or dopamine. It was built on cognitive behavioural therapy (CBT), a method for changing habits. GoodRx’s 2025 medical review also notes there is no evidence that a dopamine detox resets your brain’s dopamine response.","links":[{"text":"Live Science","href":"https://livescience.com/is-there-science-behind-dopamine-fasting-trend.html"},{"text":"Harvard Health article","href":"https://www.health.harvard.edu/blog/dopamine-fasting-misunderstanding-science-spawns-a-maladaptive-fad-2020022618917"},{"text":"GoodRx’s 2025 medical review","href":"https://www.goodrx.com/health-topic/mental-health/dopamine-detox"}]},
            {"type":"text","content":"A more accurate way to think about a dopamine detox is as a behavioural reset: stepping back from habits that constantly demand your attention and practising different ways of responding to rewards. Think of it as a digital detox with better branding. It’s also a practical first step in how to reduce phone addiction."},
            {"type":"heading","content":"The Science Behind Dopamine: Why Do We Keep Wanting More?"},
            {"type":"text","content":"Imagine opening Instagram. You don’t know exactly what you’ll see next. It could be a funny video, an interesting post, a message or absolutely nothing useful. Yet you keep scrolling. Why?"},
            {"type":"subheading","content":"1. Dopamine is more about wanting than simply feeling pleasure"},
            {"type":"text","content":"Research suggests that dopamine has an important role in motivation and the process of wanting something. It helps influence how strongly we are driven to pursue a reward."},
            {"type":"text","content":"In simple terms, there\u0027s a difference between:"},
            {"type":"list","items":["Wanting: Feeling motivated to get something.","Liking: Actually enjoying the experience when you get it."]},
            {"type":"text","content":"Think about the last time you kept scrolling without really enjoying what you saw. That’s wanting without liking."},
            {"type":"subheading","content":"2. Your brain learns from rewards"},
            {"type":"text","content":"Your brain constantly learns from experiences. When an action leads to something rewarding, you may become more likely to repeat that action in similar situations."},
            {"type":"text","content":"For example: You feel bored, open Instagram and find something entertaining, so your brain links the two. Next time you’re bored, your thumb may get there before you’ve decided anything."},
            {"type":"text","content":"This is a simplified example of a reward-learning process."},
            {"type":"subheading","content":"3. Unpredictable rewards can keep you engaged"},
            {"type":"text","content":"Imagine playing a game where you know exactly what reward you\u0027ll receive every time. Now imagine another game where the next reward is unpredictable."},
            {"type":"text","content":"The second one can create a stronger sense of anticipation."},
            {"type":"text","content":"Digital platforms often offer unpredictable content. You don\u0027t know whether the next post will be hilarious, surprising, informative or completely irrelevant. That uncertainty can encourage you to keep checking for something interesting."},
            {"type":"text","content":"Of course, dopamine isn’t the whole story. Design choices, emotions and routines all play a part. But understanding this cycle gives you a useful starting point for changing your behaviour."},
            {"type":"heading","content":"5 Signs You Might Benefit from a Dopamine Detox"},
            {"type":"text","content":"A dopamine detox isn’t something everyone needs to do. But if you recognise several of these patterns, it may be worth experimenting with a few changes."},
            {"type":"orderedList","items":["You struggle to enjoy activities without checking your phone.","You keep chasing the next interesting thing. One video is never enough.","You procrastinate even when you know what needs to be done.","You feel restless when nothing is happening.","You open apps automatically, without remembering why."]},
            {"type":"text","content":"Recognising these patterns doesn’t mean something is wrong with you. It simply gives you a chance to understand which habits you’d like to change."},
            {"type":"heading","content":"3 Ground Rules Before You Start"},
            {"type":"text","content":"A good dopamine detox is not a punishment. Before Day 1, keep these in mind:"},
            {"type":"list","items":["Pick targets, not everything. Choose the two or three habits that eat your time, such as Reels, YouTube Shorts or late-night shopping apps. You are not quitting food, friends or music.","Keep the good stuff. Sleep, exercise, meals and real conversations stay. Anyone who tells you to avoid talking to people for a “reset” has misread the whole idea.","Go gently. Small, repeatable changes beat a dramatic weekend that ends with you crying into a 3 AM video about miniature kitchens."]},
            {"type":"text","content":"One more thing: if your phone use feels out of control or is affecting your mood, sleep or daily life, speaking to a doctor or counsellor is a smart move, not a failure."},
            {"type":"heading","content":"Your Practical 7-Day Dopamine Detox Plan"},
            {"type":"text","content":"Each day introduces one manageable experiment. Some activities take just a few minutes, while others involve setting aside dedicated time. Adjust them to fit your routine."},
            {"type":"image","src":"/yourhour-website-img/blog/seven-days-plan.webp","alt":"Seven-day dopamine detox plan"},
            {"type":"subheading","content":"Day 1: Identify Your Reward Triggers"},
            {"type":"text","content":"Before changing your behaviour, become a little curious about it. You might think you use your phone because you\u0027re bored. But is boredom really the reason?"},
            {"type":"text","content":"Today, observe the moments when you automatically seek entertainment."},
            {"type":"text","content":"Try this:"},
            {"type":"list","items":["Notice every time you reach for an unnecessary distraction.","Write down what you were doing just before it happened.","Identify the emotion or situation that triggered it.","Pick your three most common triggers."]},
            {"type":"text","content":"Open your screen time tracker and note your top three apps. That’s where how to reduce screen time begins."},
            {"type":"text","content":"For example:"},
            {"type":"table","headers":["Situation","Your automatic response"],"rows":[["Difficult work task","Open Instagram"],["Feeling bored","Watch YouTube Shorts"],["Waiting for someone","Check WhatsApp"],["Feeling stressed","Play a mobile game"],["Before sleeping","Scroll through reels"]]},
            {"type":"subheading","content":"Day 2: Break the Automatic Reward Loop"},
            {"type":"text","content":"Firstly, you identified what triggers your habits. Next, change something about the environment that makes those habits easy to repeat."},
            {"type":"text","content":"The objective is to create a small pause between the urge and the action."},
            {"type":"text","content":"Try this:"},
            {"type":"list","items":["Move your most distracting apps away from your home screen.","Log out of one platform you tend to open automatically.","Disable notifications that don\u0027t need your immediate attention.","Add a little friction before opening your usual distraction."]},
            {"type":"text","content":"You don\u0027t have to delete every app. Just make mindless access a little less convenient."},
            {"type":"subheading","content":"Day 3: Practise Delayed Gratification"},
            {"type":"text","content":"This is where things get interesting."},
            {"type":"text","content":"You feel like checking your phone. Instead of acting immediately, wait. \nStart with a 10-minute delay."},
            {"type":"text","content":"Try this:"},
            {"type":"list","items":["Delay checking social media for 10 minutes when you feel an unnecessary urge.","Finish one small task before rewarding yourself with entertainment.","Complete a short work or study session before taking a recreational break.","Notice whether the urge becomes weaker, stays the same, or changes into something else."]},
            {"type":"text","content":"And if you still want to do the activity after waiting, that\u0027s fine. The point is to make a conscious decision rather than react automatically."},
            {"type":"subheading","content":"Day 4: Reintroduce Activities That Require Effort"},
            {"type":"text","content":"Think about activities you\u0027ve wanted to try but keep postponing."},
            {"type":"text","content":"Learning an instrument. Reading a book. Cooking something new. Going for a run. These activities often require more effort before you experience a sense of accomplishment."},
            {"type":"text","content":"Today, choose one:"},
            {"type":"list","items":["Read a book for 20 minutes.","Cook a meal instead of ordering one.","Go for a walk or try a physical activity.","Spend 30 minutes on a hobby you\u0027ve been neglecting."]},
            {"type":"text","content":"The purpose is to experience the satisfaction of participating in something without expecting an instant reward."},
            {"type":"subheading","content":"Day 5: Train Your Attention to Stay in One Place"},
            {"type":"text","content":"How often do you try to do multiple things at once?"},
            {"type":"text","content":"You study while checking messages. You eat while watching videos. You work while switching between multiple tabs."},
            {"type":"text","content":"It might feel like you\u0027re getting more done, but constant switching can make it harder to give your attention to any one activity."},
            {"type":"text","content":"Today, try a simple experiment:"},
            {"type":"list","items":["Choose one task you\u0027ve been postponing.","Work on it for 30 minutes without switching activities, with your phone away.","Avoid opening unrelated tabs or checking messages.","Take a short break before starting another focused session."]},
            {"type":"text","content":"You can use a timer or a focus app. The aim isn\u0027t to work continuously for hours. It\u0027s to practise staying with one thing long enough to make meaningful progress."},
            {"type":"subheading","content":"Day 6: Try a Half-Day Social Media Detox"},
            {"type":"text","content":"A half-day social media detox is the gentlest form of digital detox. Pick a four-to-six-hour window when you don\u0027t need social media for work or important communication."},
            {"type":"text","content":"Try this:"},
            {"type":"list","items":["Log out of your most-used social media apps.","Avoid replacing Instagram with YouTube Shorts or another scrolling platform.","Spend time on an offline activity you\u0027ve been postponing.","Keep your phone available for essential calls, messages and practical use.","At the end, note what you missed, what felt difficult and what you enjoyed."]},
            {"type":"text","content":"These notes are some of the best digital detox tips you can follow, because they turn a vague feeling into proof you can see."},
            {"type":"subheading","content":"Day 7: Build Your Personal Reward Routine"},
            {"type":"text","content":"You\u0027ve spent six days observing triggers, interrupting automatic behaviours, delaying rewards and trying activities that require more attention."},
            {"type":"text","content":"Now it\u0027s time to decide what you want to take forward."},
            {"type":"text","content":"A seven-day challenge isn\u0027t going to transform your brain overnight. But it can help you identify patterns and discover which changes are realistic for your lifestyle."},
            {"type":"text","content":"Try this:"},
            {"type":"list","items":["Review the triggers you identified on Day 1.","Identify which distractions you managed to reduce.","Write down which activities you genuinely enjoyed.","Notice which experiments felt difficult and why.","Choose three habits you want to continue for the next 30 days."]},
            {"type":"text","content":"Those three habits are your long-term answer to how to reduce phone addiction."},
            {"type":"heading","content":"What to Expect (Yes, It Gets Weird)"},
            {"type":"text","content":"Don’t be alarmed if you feel restless, bored or reach for your phone for no reason. Many people feel a bit twitchy at first. You may even feel phantom vibrations in your pocket. This is normal, and it’s a sign the automatic loop is being interrupted."},
            {"type":"text","content":"If you slip, don’t treat it as a failure and quit the plan. Pick up where you left off the next day. Consistency beats perfection."},
            {"type":"heading","content":"A Digital Wellbeing App Can Help You Stick to It"},
            {"type":"text","content":"Good intentions fade at 11:30 PM. A digital wellbeing app, focus app or productivity app can make the plan easier to follow."},
            {"type":"text","content":"A dopamine detox experiment starts with understanding what drives your behaviour. And sometimes, your phone usage can offer useful clues."},
            {"type":"text","content":"YourHour, a digital wellbeing app, can help you observe these patterns through its screen-time tracking, app usage insights and app management features."},
            {"type":"text","content":"You can use it to:"},
            {"type":"list","items":["Understand your usage: See how much time you spend on your phone and which apps take up most of your attention.","Set boundaries: Use app limits and blocking features to manage distracting habits.","Monitor progress: Check whether your everyday usage is changing as you practise new routines."]},
            {"type":"text","content":"It won\u0027t reset your dopamine or do the work of changing your habits for you. But it can help you understand where your attention is going, so you can make more informed choices."},
            {"type":"heading","content":"Final Thoughts"},
            {"type":"text","content":"Next time you’re in a lift, notice what you do. You might still reach for your phone. That’s okay. The goal isn’t to become someone who never scrolls. It’s to become someone who chooses when to."},
            {"type":"text","content":"Start with Day 1 today and notice your first trigger. You’ll probably be surprised by how much of your day was quietly slipping away."},
        ],
    },
    15: {
        id: 15,
        title: "How to Block Instagram Reels and YouTube Shorts | Android & iOS",
        author: "Shivam Soni",
        date: "December 19, 2026",
        category: "2026",
        image: "/yourhour-website-img/blog/how_to_block_reel.webp",
        description: "Learn how to block Instagram Reels on Android and iPhone, restrict YouTube Shorts, and reduce endless scrolling with practical screen-time controls.",
        keywords: ["How to Block Instagram Reels","How to Block YouTube Shorts","Block youtube shorts","block instagram reels","short video blocker"],
        sections: [
            {"type":"text","content":"You deleted Instagram on Sunday. You reinstalled it on Monday. About 24 hours apart."},
            {"type":"text","content":"Welcome to the club nobody wants to join. Uninstalling an app to escape Reels is like burning down your kitchen to stop snacking: technically effective, but now you can’t cook dinner and your friends can’t DM you."},
            {"type":"text","content":"The frustrating part? You might actually need these apps. Instagram keeps you connected with friends, creators and communities. YouTube is where you find tutorials, lectures, music and answers to everyday questions."},
            {"type":"text","content":"So, deleting both apps isn't exactly a practical solution."},
            {"type":"text","content":"What if you could keep the apps but get rid of the endless short-video feeds? "},
            {"type":"text","content":"Here’s how to block Instagram Reels and YouTube Shorts on Android and iPhone, explain the limitations of built-in settings, and explore a more targeted solution for Android users."},
            {"type":"heading","content":"How to Block Instagram Reels on Android"},
            {"type":"text","content":"If you want to continue using Instagram for messages, Stories and posts without opening Reels every few minutes, you need something that can restrict the Reels section independently."},
            {"type":"subheading","content":"Method 1: Use YourHour's Reel Blocker"},
            {"type":"text","content":"YourHour App offers a dedicated Reel Blocker for Android that detects supported short-video sections inside social media applications."},
            {"type":"text","content":"Instead of blocking Instagram completely, it can stop Reels while keeping the rest of Instagram available."},
            {"type":"minorHeading","content":"How to set it up:"},
            {"type":"orderedList","items":["Download and open YourHour on your Android phone.","Navigate to the Focus tab in the bottom navigation bar.","Find the Instagram card among the supported apps installed on your phone.","Tap Instagram to open its Short Video Blocker setup.","Choose how you want to manage Reels: Block, Daily Limit, Nudge or Just Track.","Configure the rule according to your preference.","Tap Turn on and allow the required Android Accessibility permission.","Open Instagram and visit Reels to test your settings."]},
            {"type":"text","content":"That's it. You can now manage Instagram Reels separately from the rest of the app."},
            {"type":"subheading","content":"Choose How You Want to Block Instagram Reels"},
            {"type":"text","content":"YourHour offers four modes, and you can configure each supported application separately."},
            {"type":"minorHeading","content":"1. Block Mode"},
            {"type":"text","content":"Want Reels out of your Instagram experience altogether? Choose Block mode."},
            {"type":"text","content":"You can customise it further:"},
            {"type":"list","items":["Choose whether to allow 0, 1, 2, 3 or 5 short videos before blocking.","Set a waiting period of 5, 10 or 30 minutes before videos are allowed again.","Block Reels throughout the day or during up to three specific time windows.","Add a personal reason that appears on the block screen.","Choose another app to open instead of Reels."]},
            {"type":"text","content":"For example, you could allow one Reel when a friend sends you something interesting, but block the feed when you start scrolling continuously."},
            {"type":"minorHeading","content":"2. Daily Limit Mode"},
            {"type":"text","content":"Don't want to block Reels completely? Set a daily viewing allowance instead."},
            {"type":"text","content":"Choose how many minutes you want to spend watching Reels. Once you reach the limit, supported Reels content is blocked for the rest of the day."},
            {"type":"text","content":"This is useful if you enjoy short videos but want to prevent them from taking over your free time."},
            {"type":"minorHeading","content":"3. Nudge Mode"},
            {"type":"text","content":"Sometimes, you don't need a strict restriction. You just need a reminder."},
            {"type":"text","content":"Nudge mode displays a pause screen after a selected number of videos or minutes. It gives you a moment to decide whether you actually want to continue watching."},
            {"type":"minorHeading","content":"4. Just Track Mode"},
            {"type":"text","content":"Not ready to block anything yet? Start by understanding your usage."},
            {"type":"text","content":"Just Track records your short-video activity, including the number of videos watched and time spent watching them, without blocking access."},
            {"type":"subheading","content":"Method 2: Use Android Digital Wellbeing"},
            {"type":"text","content":"If you don't need a separate Reels restriction and simply want to limit Instagram usage, Android's built-in Digital Wellbeing feature can help."},
            {"type":"minorHeading","content":"Follow these steps:"},
            {"type":"orderedList","items":["Open Settings on your Android phone.","Search for Digital Wellbeing & parental controls.","Open the usage dashboard.","Find Instagram in the application list.","Tap the app and select App timer.","Set your preferred daily time allowance.","Save the timer."]},
            {"type":"text","content":"Once you reach the limit, Instagram will be paused until the timer resets."},
            {"type":"text","content":"The limitation: This restricts Instagram as a whole. You won't be able to use the remaining time exclusively for messages or Stories."},
            {"type":"text","content":"Settings and menu names may differ depending on your Android manufacturer and software version."},
            {"type":"heading","content":"How to Block YouTube Shorts on Android"},
            {"type":"text","content":"YouTube is useful for learning, entertainment and staying informed. The problem begins when a quick search turns into an extended Shorts session."},
            {"type":"text","content":"Here are two ways to manage it."},
            {"type":"subheading","content":"Method 1: Use YourHour's Short Video Blocker"},
            {"type":"text","content":"YourHour can also detect and block YouTube Shorts independently of regular YouTube videos."},
            {"type":"minorHeading","content":"How to set it up:"},
            {"type":"orderedList","items":["Open YourHour on your Android phone.","Navigate to the Focus tab.","Find YouTube among the supported applications.","Tap the YouTube card.","Select Block, Daily Limit, Nudge or Just Track.","Configure your preferred settings.","Tap Turn on and allow Accessibility permission if prompted.","Open YouTube and visit the Shorts feed to test the restriction."]},
            {"type":"text","content":"The advantage is that you can continue watching regular YouTube videos while managing Shorts separately."},
            {"type":"subheading","content":"Method 2: Set a Shorts Feed Limit in YouTube"},
            {"type":"text","content":"YouTube also provides a built-in Shorts Feed limit. One particularly useful feature is the option to set the limit to zero minutes."},
            {"type":"minorHeading","content":"Here's how:"},
            {"type":"orderedList","items":["Open the YouTube app.","Tap the You tab.","Open Settings.","Select Time management.","Tap Shorts Feed limit.","Choose your preferred limit, including zero minutes if available.","Save your selection."]},
            {"type":"text","content":"When you reach the selected limit, YouTube displays a reminder."},
            {"type":"text","content":"But there's a catch: The reminder can be dismissed or ignored. So, even a zero-minute setting isn't necessarily a permanent or enforced block."},
            {"type":"text","content":"It's a useful starting point if you want to reduce Shorts usage without installing another application."},
            {"type":"heading","content":"Other Short Videos You Can Block on Android"},
            {"type":"text","content":"Instagram and YouTube aren't the only platforms with endless short-video feeds."},
            {"type":"text","content":"If you frequently switch between applications, restricting just one platform might not solve the problem."},
            {"type":"text","content":"YourHour's Short Video Blocker also supports:"},
            {"type":"list","items":["Snapchat Spotlight: Restrict Spotlight while keeping Snapchat's camera, chats and Stories available.","Facebook Reels: Block Reels while continuing to use Facebook and Facebook Lite for other activities.","Instagram Lite: Manage Reels separately from the rest of Instagram Lite."]},
            {"type":"text","content":"Each supported app can have its own blocking mode and settings."},
            {"type":"heading","content":"How to Block Instagram Reels on iPhone"},
            {"type":"text","content":"iPhone users have a different set of options."},
            {"type":"text","content":"Apple provides Screen Time to manage app usage, while Instagram has its own time-management reminders. However, these options do not provide a dedicated setting to block only Instagram Reels."},
            {"type":"subheading","content":"Method 1: Use Apple Screen Time"},
            {"type":"text","content":"You can set a daily limit for Instagram using Apple's built-in Screen Time feature."},
            {"type":"minorHeading","content":"Follow these steps:"},
            {"type":"orderedList","items":["Open Settings on your iPhone.","Tap Screen Time.","Open App Limits or the available time allowance settings.","Select Instagram.","Set your preferred daily time limit.","Configure the available restriction and passcode options."]},
            {"type":"text","content":"Once you reach the limit, iOS displays a time-limit screen."},
            {"type":"text","content":"You can also use Downtime to restrict selected applications during specific hours."},
            {"type":"text","content":"Remember: This restricts Instagram as a whole. It doesn't distinguish between Reels, Stories, posts and direct messages."},
            {"type":"subheading","content":"Method 2: Use Instagram's Daily Limit"},
            {"type":"text","content":"If you don't want to restrict the entire application, Instagram also provides a Daily Limit reminder."},
            {"type":"minorHeading","content":"To access it:"},
            {"type":"orderedList","items":["Open Instagram.","Go to your profile.","Tap the three-line menu.","Open Time management.","Find Daily Limits.","Select your preferred time allowance."]},
            {"type":"text","content":"Instagram will remind you when you've reached the selected daily limit. However, this is a reminder rather than a dedicated Reels restriction."},
            {"type":"heading","content":"How to Block YouTube Shorts on iPhone"},
            {"type":"text","content":"YouTube offers the same Shorts Feed limit option on iPhone as it does on Android."},
            {"type":"subheading","content":"Here's how to use it:"},
            {"type":"orderedList","items":["Open YouTube on your iPhone.","Tap the You tab.","Open Settings.","Select Time management.","Tap Shorts Feed limit.","Select zero minutes or another available limit.","Save your selection."]},
            {"type":"text","content":"When you reach the limit, YouTube displays a reminder that you can dismiss or ignore."},
            {"type":"text","content":"If you want to restrict YouTube entirely rather than just Shorts, you can also use Apple Screen Time."},
            {"type":"subheading","content":"To set an app limit:"},
            {"type":"orderedList","items":["Open iPhone Settings.","Go to Screen Time.","Open App Limits.","Select YouTube.","Set your preferred daily allowance.","Save the restriction."]},
            {"type":"text","content":"This limits the whole YouTube app, including regular videos."},
            {"type":"heading","content":"How to Make Your Reel and Shorts Restrictions Harder to Bypass"},
            {"type":"text","content":"Setting up a blocker is one thing. Sticking to it when you're bored or procrastinating is another."},
            {"type":"text","content":"That's why YourHour includes additional controls for users who want to make their restrictions more deliberate."},
            {"type":"subheading","content":"1. Schedule your blocked hours"},
            {"type":"text","content":"You don't necessarily have to block short videos all day. Set up three time windows for each supported app. For example:"},
            {"type":"list","items":["Morning: 6 AM–9 AM.","Work or study: 4 PM–7 PM.","Bedtime: 10 PM–7 AM."]},
            {"type":"text","content":"You can also choose your own days and timings."},
            {"type":"subheading","content":"2. Add a personal reason"},
            {"type":"text","content":"When the block screen appears, it can display a reminder you've written yourself."},
            {"type":"text","content":"For example:"},
            {"type":"list","items":["I want more time for reading.","Finish studying before scrolling.","Sleep first, scroll never."]},
            {"type":"text","content":"A small reminder can help you reconnect with the reason you set the restriction."},
            {"type":"subheading","content":"3. Choose an alternative app"},
            {"type":"text","content":"You can select another application to open from the block screen."},
            {"type":"text","content":"For example, if you want to replace scrolling with reading, choose your preferred reading app."},
            {"type":"subheading","content":"4. Set limited unlocks"},
            {"type":"text","content":"If you need occasional access, you can allow a limited number of unlocks per day."},
            {"type":"text","content":"YourHour lets you choose 1, 2, 3 or 5 unlocks, with each lasting 5, 10 or 15 minutes. A 10-second wait before an unlock gives you an opportunity to reconsider."},
            {"type":"subheading","content":"5. Lock your settings"},
            {"type":"text","content":"If you tend to disable restrictions whenever you feel like scrolling, use Lock My Settings."},
            {"type":"text","content":"You can lock your settings for 1, 3 or 7 days. While locked, changes that make blocking less strict are delayed by up to 24 hours."},
            {"type":"text","content":"This adds friction to impulsive changes without making the restriction impossible to turn off."},
            {"type":"heading","content":"How to Track Your Reels and Shorts Usage"},
            {"type":"text","content":"Blocking is only one part of the process. Understanding your usage can help you decide which restrictions are actually working."},
            {"type":"text","content":"YourHour provides short-video usage information, including:"},
            {"type":"list","items":["Number of videos blocked.","Number of videos watched in applicable modes.","Time spent watching short videos.","Daily and all-time blocking counts.","A seven-day usage chart, separated by app.","Insights into when you watch most.","Comparisons between the current week and the previous week.","Estimated time saved."]},
            {"type":"text","content":"You can also use the weekly plan feature in Daily Limit mode. YourHour can gradually reduce your allowance by 10% each week until it reaches the limit you've chosen. If your usual usage isn't known yet, it first measures your usage for a week."},
            {"type":"text","content":"Instead of guessing how much time you're losing to short videos, you can use actual usage information to make adjustments."},
            {"type":"heading","content":"Final Thoughts"},
            {"type":"text","content":"Now you know how to block Instagram Reels without losing your messages."},
            {"type":"text","content":"Because, you might need Instagram for your friends, YouTube for learning and Facebook for staying connected. The problem isn't always the app itself. Sometimes, it's one particular feature that keeps pulling you back."},
            {"type":"text","content":"Start by identifying which short-video feed takes up most of your time. Choose a restriction that works with your phone, configure it and see how much difference it makes."},
            {"type":"text","content":"And the next time you open Instagram to reply to a message, maybe you'll actually get around to replying before the next 20 Reels find you."},
        ],
    },
    16: {
        id: 16,
        title: "5 Best App Blockers for Students in 2027 to Reclaim Focus",
        author: "Lakhan Panwar",
        date: "December 22, 2026",
        category: "2026",
        image: "/yourhour-website-img/blog/5_best_app_blockers_for_students.webp",
        imageAlt: "5 Best App Blockers for Students",
        description: "Compare the 5 best app blockers for students in 2027. Find tools with Strict Mode, study schedules, Reels and Shorts blocking, and screen-time reports.",
        keywords: ["Best App Blockers for Students", "App Blockers for Students", "Short Video Blocker", "Reels blocker app"],
        sections: [
            {"type":"text","content":"You sit down to study at 9 AM. By 9:15, you've checked WhatsApp, watched three Instagram Reels and opened YouTube for a lecture. Somehow, an hour later, you're watching a video about someone's morning routine."},
            {"type":"text","content":"Your books are still open. Your study session, however, has gone somewhere else."},
            {"type":"text","content":"If you're preparing for JEE, NEET, UPSC, or any competitive examination, you already know that consistency matters more than occasional bursts of motivation. And simply switching off your phone isn't always practical. You might need WhatsApp for study groups, Instagram for updates from creators and communities, YouTube for lectures, Google for research, or Telegram for exam updates."},
            {"type":"text","content":"That's where reels blocker app can help."},
            {"type":"text","content":"In this guide, we'll compare the 5 best app blockers for students in 2027, looking at blocking strength, scheduling, Strict Mode, short-video restrictions, usage reports, and device compatibility. We'll also show you how to build a practical study-day setup for JEE, NEET, and UPSC preparation."},
            {"type":"heading","content":"The 5 Best App Blockers for Students at a Glance"},
            {"type":"table","headers":["App","Best for","Platforms","Blocks only Reels/Shorts?","Lock strength","Scheduling","Cost"],"rows":[["YourHour","Mobile reel and shorts-video control","Android","Yes","Strict Mode, Lock my settings","Up to 3 blocked windows per app","Free tracking; Pro for blocking (free trial via short ad)"],["AppBlock","Flexible locks on any phone","Android, iPhone","Yes, but Seleective","Strict Mode (PIN, charger, timer, cooldown, approval)","By time, location or Wi-Fi","Free to download"],["Opal","iPhone users","iPhone, Android, macOS","No dedicated feed-level blocking ","Deep Focus (Pro)","Scheduled sessions","Free tier; Pro $99.99/year, Team Pro available"],["Forest","A gentle, gamified nudge","iOS, Android, browser","No dedicated feed-level blocking ","None (your tree withers)","Timer sessions, Time Guard","One-time purchase, around $4 in the US"],["Freedom","Cross-device blocking ","Android, iOS, Windows, Mac, Chromebook, Linux","No dedicated feed-level blocking ","Locked Mode ","Recurring schedules with Premium ","Free & Premium Subscription"]]},
            {"type":"heading","content":"1. YourHour: Best for Blocking Reels and Shorts Without Blocking Entire Apps","links":[{"text":"YourHour","href":"https://www.yourhourapp.com/"}]},
            {"type":"text","content":"Most reels blocker app force a choice: block YouTube and lose your lectures, or keep it and lose your evening. YourHour’s Reel Blocker is built for that exact problem. It targets YouTube Shorts, Instagram Reels (including Instagram Lite), Snapchat Spotlight, and Facebook Reels, while regular YouTube videos and Instagram messages keep working.","links":[{"text":"Reel Blocker","href":"https://www.yourhourapp.com/reel-blocker"}]},
            {"type":"text","content":"What stands out for exam prep:"},
            {"type":"list","items":["Selective blocking: each supported app has its own mode: Block, Daily limit, Nudge or Just track. For Block, you choose how many short videos can play first (none, 1, 2, 3 or 5).","Scheduling: set blocked hours all day or in up to three windows per app, such as morning revision, an evening study block and bedtime.","Lock strength: Strict Mode locks an app once its daily usage limit is reached, preventing further access under the active restriction. Lock My Settings adds another layer of control by freezing your blocking rules for 1, 3 or 7 days. Any change that makes your restrictions less strict is delayed by up to 24 hours.","Reports: you can see short videos blocked and watched, time spent, a seven-day chart by app, week-on-week comparisons and estimated time saved. A weekly plan can lower your daily limit by 10% each week.","A block screen you write yourself: add a reason of up to 80 characters and an app to open instead, such as your notes or a PDF reader."]},
            {"type":"subheading","content":"Limitations"},
            {"type":"list","items":["The dedicated Short Video Blocker described here is an Android feature.","Students who primarily need advanced laptop and desktop website blocking may prefer a desktop-focused tool.","Some advanced blocking features require Pro access."]},
            {"type":"text","content":"Best for: Android users preparing for JEE, NEET, UPSC or boards who need YouTube for lectures and Instagram for study groups, but not for Reels."},
            {"type":"heading","content":"2. AppBlock: Best for Strict Study Schedules and Custom Blocking Rules","links":[{"text":"AppBlock","href":"https://appblock.app/"}]},
            {"type":"text","content":"AppBlock is a strong option if you want your phone to follow a predefined study timetable rather than relying on you to activate restrictions manually."},
            {"type":"text","content":"It offers several ways to decide when applications and websites should be blocked."},
            {"type":"text","content":"What stands out:"},
            {"type":"list","items":["Strict Mode: prevents you from editing or disabling active restrictions. Depending on the selected configuration, it can also restrict uninstalling the app or accessing certain device settings. It offers different unlocking conditions, including PIN, timer, cooldown, charger, and approval-based options.","Flexible Scheduling: you can create schedules based on specific days and time windows, daily or hourly usage limits, number of application launches, and location & Wi-Fi conditions.","Selective Content Blocking: supports blocking specific short-form content on Android, including Instagram Reels and YouTube Shorts. ","Usage Insights: helps you understand app and website usage, focus patterns, pickups, and changes in your habits over time."]},
            {"type":"subheading","content":"Limitations"},
            {"type":"list","items":["The number of schedules and available restrictions varies between free and Premium plans.","Some advanced Strict Mode options require Premium.","Its feature availability and blocking behaviour differ between Android and iOS."]},
            {"type":"text","content":"Best for: Students who need structured study schedules and stronger restrictions across multiple apps and websites."},
            {"type":"heading","content":"3. Opal: Best for iPhone Users","links":[{"text":"Opal","href":"https://opalapp.com/"}]},
            {"type":"text","content":"If you're an iPhone user, Opal is worth considering. It focuses on helping you create distraction-free periods and build more consistent screen-time habits. It also offers scheduled blocks, daily app and website limits and a focus score."},
            {"type":"text","content":"What stands out:"},
            {"type":"list","items":["Focus Sessions: you can start focus sessions to restrict selected applications and websites during dedicated study periods.","Deep Focus: provides a stronger level of restriction. It is designed to prevent you from cancelling or bypassing an active focus session.","Schedules and App Limits: organise your restrictions around daily routines, set recurring focus periods, and establish limits for distracting applications.","Focus Reports: get information about screen time and focus activity, helping you understand whether your restrictions are improving your habits."]},
            {"type":"subheading","content":"Limitations"},
            {"type":"list","items":["Some advanced features, including stronger focus controls, are paid.","Feature availability differs between iOS and Android.","It is primarily focused on application-level restrictions rather than being a dedicated short-video blocker."]},
            {"type":"text","content":"Best for: iPhone users who want a polished experience and a hard lock, and can afford Pro or the student discount."},
            {"type":"heading","content":"4. Forest: Best for Gamified Focus Sessions","links":[{"text":"Forest","href":"https://www.forestapp.cc/"}]},
            {"type":"text","content":"Forest takes a slightly different approach to productivity. Instead of simply blocking distracting apps, it turns your study sessions into a game. You plant a virtual tree when you start focusing, and it grows as long as you stay away from distracting applications. Leave your focus session to use a restricted app, and your tree withers."},
            {"type":"text","content":"For students who struggle with motivation, this small visual reward can make sticking to a study routine more engaging."},
            {"type":"text","content":"What stands out:"},
            {"type":"list","items":["Gamified Focus Timer: Set a study duration and grow virtual trees as you complete your focus sessions. Over time, your sessions create a visual forest representing your productivity.","Time Guard: Schedule app-blocking windows for specific times of the day, such as coaching hours, revision sessions or bedtime.","Personalised Allowlist: Keep essential study applications accessible while restricting distracting ones. Custom allowlists and additional controls depend on the plan.","Focus Reports: Track your focus sessions through weekly, monthly and yearly statistics. You can also organise sessions using custom tags such as JEE Preparation, Revision or Mock Tests.","Plant Together: Invite friends or study partners to join a shared focus session. If someone leaves, the group's virtual tree withers."]},
            {"type":"subheading","content":"Limitations"},
            {"type":"list","items":["Forest is primarily designed around focus sessions and app-level restrictions, rather than selectively blocking Instagram Reels or YouTube Shorts.","Its gamified approach works best for students who respond to visual rewards and motivation.","Some advanced features, including custom allowlists and additional scheduling controls, require an upgrade."]},
            {"type":"text","content":"Best for: Students who want to build consistent study habits through gamified focus sessions, scheduled app restrictions and group accountability."},
            {"type":"heading","content":"5. Freedom: Best for Blocking Distractions Across Multiple Devices","links":[{"text":"Freedom","href":"https://freedom.to/"}]},
            {"type":"text","content":"Here's a familiar situation: you block Instagram on your phone, open your laptop to study, and spend the next half hour browsing distracting websites."},
            {"type":"text","content":"Freedom is designed for people who need their restrictions to extend beyond one device."},
            {"type":"text","content":"What stands out:"},
            {"type":"list","items":["Cross-Device Blocking: supports multiple platforms, including Android, iOS, Windows, Mac, and ChromeOS.","Website and App Blocking: you can block distracting websites, applications, or even internet access during a focus session.","Scheduled Sessions: with Premium, you can create recurring schedules so your restrictions begin automatically.","Locked Mode: makes it harder to end an active session or change its restrictions before the session finishes."]},
            {"type":"subheading","content":"Limitations"},
            {"type":"list","items":["Advanced scheduling and Locked Mode require Premium.","It focuses on blocking applications and websites rather than selectively blocking individual short-video feeds.","Students who only need mobile app restrictions may find some of its cross-device features unnecessary."]},
            {"type":"text","content":"Best for: Students who study on both phones and laptops and frequently switch between devices."},
            {"type":"heading","content":"Sample Study Day: A JEE/NEET Setup with YourHour (Android)"},
            {"type":"text","content":"Here’s an example setup for an aspirant who studies on YouTube and keeps Instagram for a study group. Adjust the times to your own routine."},
            {"type":"table","headers":["Time","What you want","YourHour setting"],"rows":[["9 AM to 12 PM","Morning revision, no Reels","Reel Blocker on Instagram and YouTube: Block mode, 0 videos allowed, blocked window 9 AM to 12 PM"],["4 PM to 7 PM","Lectures on, Shorts off, DMs open","Same Block mode with a second window. YouTube lectures and Instagram messages stay open"],["10 PM to 7 AM","Protect your sleep","A third window for bedtime, across all supported apps"],["All day","Keep Instagram from taking over","A 30-minute daily limit on Instagram with Strict Mode, so the app locks when time is up"],["Before mock tests","No weak-moment changes","Lock my settings for 7 days. Changes that make blocking easier wait up to 24 hours"],["Emergencies","A little slack","1 unlock a day of 5 minutes, after a 10-second wait"]]},
            {"type":"text","content":"Make the block screen work for you: write a reason such as “Chapter first, scroll later” and choose your notes or PDF app to open instead. That turns a blocked moment into a nudge towards what you meant to do."},
            {"type":"heading","content":"Final Thoughts"},
            {"type":"text","content":"Next time you open YouTube for one lecture, imagine that it plays the lecture, and only the lecture. That’s the whole idea behind a good reels blocker app: you keep the tools you need and lose the ones that eat your evenings."},
            {"type":"text","content":"Pick the one that fits your phone, set it up before your next study block and give it a week. Your future exam-day self will thank you."},
        ],
    },
    17: {
        id: 17,
        title: "2027 Digital Detox Challenge: Reclaim Your First 7 Days",
        author: "Rahul Purswani",
        date: "December 24, 2026",
        category: "2026",
        image: "/yourhour-website-img/blog/digital-detox-2027-cover.webp",
        imageAlt: "2027 Digital Detox Challenge: Reclaim Your First 7 Days",
        description: "Compare the 5 best app blockers for students in 2027. Find tools with Strict Mode, study schedules, Reels and Shorts blocking, and screen-time reports.",
        keywords: ["Digital Detox", "Digital Detox Challenge", "reduce screen time", "social media detox", "screen time tracker", "screen time management"],
        sections: [
            {"type":"text","content":"Every January 1st, millions of us make the same promises."},
            {"type":"text","content":"This year, I'll exercise regularly. I'll finally finish those books sitting on my shelf. I'll learn something new, eat healthier, save more money, and become a more organised version of myself."},
            {"type":"text","content":"And somewhere between making these promises and planning how to achieve them, we pick up our phones to check Instagram."},
            {"type":"text","content":"One Reel becomes ten. A quick WhatsApp check turns into a conversation with three different people. And before we know it, the first hour of the new year has gone into scrolling."},
            {"type":"text","content":"The irony? We probably haven't even started working on those resolutions yet."},
            {"type":"text","content":"And we're certainly not alone."},
            {"type":"text","content":"A Pew Research Center survey of 9,750 US adults, conducted in May and June 2026, found that 45% had tried to reduce their smartphone use in the previous 12 months. Among those who tried, only 25% described themselves as extremely or very successful.","links":[{"text":"Pew Research Center survey of 9,750 US adults","href":"https://www.pewresearch.org/chart/45-of-americans-have-tried-to-cut-back-on-smartphone-use-a-quarter-of-them-say-they-were-highly-successful/"}]},
            {"type":"text","content":"But what if we approached it differently this year?"},
            {"type":"text","content":"Instead of making another resolution to simply \"use my phone less\", what if you made a promise to experience more of life outside it?"},
            {"type":"text","content":"Explore somewhere new. Have conversations that don't involve sending memes. Pick up an old hobby. Enjoy a meal without watching someone else's food review. And maybe, just maybe, rediscover what you like doing when you're not scrolling."},
            {"type":"text","content":"That's what this challenge is about."},
            {"type":"text","content":"Seven days. Seven missions. A few fun experiments. And absolutely no need to throw your phone away."},
            {"type":"heading","content":"What Is a Digital Detox?"},
            {"type":"text","content":"A digital detox is a planned break from, or reset of, your screen habits so you can use your devices on purpose instead of on autopilot. It doesn’t mean throwing your phone away or moving to a cabin with no Wi-Fi."},
            {"type":"text","content":"The idea is to become more intentional about when you use it and when you don't."},
            {"type":"text","content":"This challenge is built on three ideas:"},
            {"type":"list","items":["Small beats Big. One clear mission a day, not a total shutdown.","Your calendar does half the work. The weekend and the first Monday back are built in.","You keep score. A simple scorecard (below) makes progress visible, which is half the fun."]},
            {"type":"heading","content":"The Rules: Just 4, Nothing Complicated"},
            {"type":"text","content":"Before we begin, here are four simple rules."},
            {"type":"orderedList","items":["Start on January 1, 2027. That's a Friday, which means the first weekend is already part of the challenge. If you're reading this later, start whenever you like.","Complete the mission, not a perfect streak. Miss a task? No problem. Continue with the next one. No restarting, no guilt.","Keep your essentials accessible. Calls, messages from family, maps, banking and work-related apps are not the enemy.","Tell one person about it. Ask a friend, sibling or partner to join you. Having someone to share the experience with makes it more enjoyable."]},
            {"type":"heading","content":"Your 7-Day Digital Detox Challenge for 2027"},
            {"type":"text","content":"Ready? Here are your seven missions."},
            {"type":"text","content":"Each day has a main challenge, an optional bonus round and a little explanation of why it matters."},
            {"type":"subheading","content":"Day 1 (Friday, Jan 1): Meet Your Phone"},
            {"type":"text","content":"Mission: find your real number. Guess your daily screen time, write it down, then check it on a screen time tracker. Note your top three apps and how often you pick up your phone."},
            {"type":"text","content":"Bonus round: screenshot your numbers. That’s your “before” photo, and you’ll be glad you took it on Day 7."},
            {"type":"text","content":"Why it works: you can’t figure out how to reduce screen time without knowing where it goes. The gap between your guess and the real number might be the wake-up call you need."},
            {"type":"subheading","content":"Day 2 (Saturday, Jan 2): The Great Digital Declutter"},
            {"type":"text","content":"Mission: clear out the noise."},
            {"type":"list","items":["Unfollow or mute 20 accounts that leave you feeling worse, not better.","Delete five apps you haven’t opened in a month.","Switch off every notification that isn’t from a real person."]},
            {"type":"text","content":"Bonus round: unsubscribe from five promotional emails. Future you will not miss “Last chance: 12% off!”"},
            {"type":"text","content":"Why it works: a cleaner feed gives your thumb less to chase."},
            {"type":"subheading","content":"Day 3 (Sunday, Jan 3): Offline Sunday, 3-Hour Edition"},
            {"type":"text","content":"Mission: put your phone in a drawer for three hours. Fill them with something that uses your hands: cooking, a walk, a board game, tidying, a jigsaw."},
            {"type":"text","content":"Bonus round: afterwards, write down how you felt in one sentence. These tiny notes are some of the best digital detox tips you can follow, because they turn a vague feeling into proof."},
            {"type":"text","content":"Why it works: this is a mini social media detox. You’ll feel twitchy at first, and that’s normal. It usually passes sooner than you expect."},
            {"type":"subheading","content":"Day 4 (Monday, Jan 4): Shield Your Work and Study Hours"},
            {"type":"text","content":"Mission: it’s the first Monday back, so protect your focus. Pick a focus app or app blocker, and use it to block distracting apps for two focus sessions of 25 minutes each."},
            {"type":"text","content":"Bonus round: keep your phone in another room during those sessions."},
            {"type":"text","content":"Why it works: the best time to defend your attention is before the urge shows up, not during it."},
            {"type":"subheading","content":"Day 5 (Tuesday, Jan 5): Put Your Feeds on a Leash"},
            {"type":"text","content":"Mission: tame the endless feeds. Set a daily limit on your most-scrolled app (30 minutes is a good start), or block the short-video feed such as Reels or Shorts while keeping the rest of the app."},
            {"type":"text","content":"Bonus round: log out of one social app so it takes a password to get back in."},
            {"type":"text","content":"Why it works: to limit screen time, you need friction. A limit that is easy to dismiss won’t survive a boring Tuesday."},
            {"type":"subheading","content":"Day 6 (Wednesday, Jan 6): Win the Night"},
            {"type":"text","content":"Mission: charge your phone outside the bedroom tonight, use a basic alarm clock and keep the last hour before bed screen-light."},
            {"type":"text","content":"Bonus round: swap the scroll for a paper book, a stretch or a podcast with the screen off."},
            {"type":"text","content":"Why it works: the late hours are when feeds feel hardest to leave. Take the phone out of the room and the problem mostly solves itself."},
            {"type":"subheading","content":"Day 7 (Thursday, Jan 7): Lock It In Before Quitter’s Day"},
            {"type":"text","content":"Mission: check your numbers against Day 1. Then pick the three changes you want to keep, and make one of them hard to undo, such as a passcode someone else sets or a locked app limit."},
            {"type":"text","content":"Bonus round: put a 10-minute check-in on your calendar for Tuesday, January 12. Strava and Runna identify it as Quitter’s Day for 2027, a useful reminder to check in with your goals before the January motivation dip."},
            {"type":"text","content":"Why it works: it takes time for new habits to stick. A UCL study found a new daily habit took about 66 days on average to feel automatic, so you’re only getting started."},
            {"type":"heading","content":"Your 7-Day Scorecard"},
            {"type":"text","content":"Copy this into your notes app, or print it out. Give yourself one tick for each mission and a star for each bonus round."},
            {"type":"table","headers":["Day","Date","Mission","Done","Bonus"],"rows":[["1","Fri, Jan 1","Count before you cut","☐","☐"],["2","Sat, Jan 2","Digital declutter","☐","☐"],["3","Sun, Jan 3","Offline Sunday","☐","☐"],["4","Mon, Jan 4","Shield work and study hours","☐","☐"],["5","Tue, Jan 5","Put your feeds on a leash","☐","☐"],["6","Wed, Jan 6","Win the night","☐","☐"],["7","Thu, Jan 7","Lock it in","☐","☐"]]},
            {"type":"text","content":"How to read your score: 5 or more missions is a strong start. All 7 plus 4 bonus rounds? You’ve earned a very smug weekend."},
            {"type":"heading","content":"What If You Slip?"},
            {"type":"text","content":"You will, at some point. You’ll pick up your phone for one thing and look up forty minutes later. That doesn’t end the challenge. Put the phone down, note what triggered it, and carry on with the next mission."},
            {"type":"text","content":"The point of a digital detox isn’t a perfect streak. It’s noticing the pull sooner each time."},
            {"type":"heading","content":"Tools That Make the Challenge Easier"},
            {"type":"text","content":"Good intentions fade quickly, so let your phone help. Here are a few options for different parts of the challenge:"},
            {"type":"list","items":["Screen time dashboards: Android’s Digital Wellbeing and iPhone’s Screen Time show your daily numbers for Day 1 and Day 7.","Focus timers: Forest grows a virtual tree while you stay off your phone, which is handy for Day 4.","App blockers: AppBlock lets you block apps and websites on a schedule.","YourHour: a digital detox app that combines a screen time tracker, app limits and, on Android, a Reel Blocker that stops Reels and Shorts while keeping the rest of the app open, which helps on Days 4 and 5. On iPhone, YourHour is available for screen time management."]},
            {"type":"text","content":"The best tool is the one you’ll actually use, so pick one and stick with it for the week."},
            {"type":"heading","content":"After Day 7: Keep the Momentum"},
            {"type":"text","content":"On Friday, January 8, open your calendar reminder and ask three questions:"},
            {"type":"list","items":["Which mission made the biggest difference?","Which one will I keep doing every week?","What’s the next small step on how to reduce phone addiction in my own life?"]},
            {"type":"text","content":"Then repeat the missions you liked, drop the ones you didn’t and check your screen time every Sunday. Small checks beat dramatic resets."},
            {"type":"heading","content":"Final Thoughts"},
            {"type":"text","content":"Think about the things you want to remember when 2027 comes to an end."},
            {"type":"text","content":"The places you visited. The people you spent time with. The new things you learned. The hobbies you finally tried. The conversations that made you laugh. The ordinary afternoons that turned into lovely memories."},
            {"type":"text","content":"Now think about how many hours you want to spend remembering the Reels you watched."},
            {"type":"text","content":"Probably not that many."},
            {"type":"text","content":"Your phone isn't going anywhere, and you don't have to give up everything you enjoy online. But you can decide that it doesn't need to be part of every meal, every break, every conversation and every quiet moment."},
            {"type":"text","content":"So, this year, make a slightly different resolution."},
            {"type":"text","content":"Promise yourself more experiences, more real conversations, more curiosity and more time doing things you actually enjoy."},
            {"type":"text","content":"And remember: the best part of a digital detox isn't the time you spend away from your phone. It's what you choose to do with that time."},
            {"type":"text","content":"Here's to a more intentional, more interesting and more present 2027."},
        ],
    },
    18: {
        id: 18,
        title: "5 Best Time Management Apps for 2027 | Comparison Guide",
        author: "Shivam Soni",
        date: "December 28, 2026",
        category: "2026",
        image: "/yourhour-website-img/blog/5_Best_Time_Management_Apps_2027.webp",
        imageAlt: "Time Management Apps for 2027 | Screen Time Tracking | Screen Time Management",
        description: "Looking for the best time management apps in 2027? Compare YourHour, StayFree, AppBlock, Opal and Regain by features, pricing and benefits.",
        keywords: ["Time Management Apps", "Time Management Apps for 2027", "Screen Time Management Apps", "Screen Time Tracking", "Screen Time Management", "block distracting apps"],
        sections: [
            {"type":"text","content":"You planned to finish that important assignment, clear your pending emails, work on a personal project and maybe even squeeze in a workout today."},
            {"type":"text","content":"But somehow, the day disappeared."},
            {"type":"text","content":"A few Instagram checks turned into 40 minutes of scrolling. YouTube was supposed to be playing a tutorial, but you somehow ended up watching random videos. And that quick phone break? Well, it wasn't particularly quick."},
            {"type":"text","content":"Sound familiar? Most of us don't necessarily have a time shortage. We have a time-management problem, and our phones can make it worse."},
            {"type":"text","content":"That's where time management apps can help. They give you a clearer picture of where your hours go, help you block distractions and make it easier to protect time for the things that actually matter."},
            {"type":"text","content":"But with so many productivity apps available, which ones are worth trying in 2027?"},
            {"type":"text","content":"We've shortlisted five options: YourHour, StayFree, AppBlock, Opal and Regain. Each approaches screen time management differently, so the right choice depends on whether you want better screen-time insights, stronger app restrictions or a more structured focus routine."},
            {"type":"text","content":"Let's compare them."},
            {"type":"heading","content":"What Are Time Management Apps?"},
            {"type":"text","content":"Time management apps are digital tools that help you organise your time, manage distractions, track activities and stay focused on your priorities."},
            {"type":"text","content":"Some help you plan tasks and deadlines. Others track how you spend your time or restrict access to distracting apps during work, study or personal time."},
            {"type":"text","content":"This guide focuses on the second category: apps that help you manage digital distractions and become more intentional about your phone usage."},
            {"type":"text","content":"Because sometimes, the biggest obstacle between you and a productive afternoon isn't your workload. It's the little notification that says someone just posted a new Reel."},
            {"type":"heading","content":"5 Best Time Management Apps for 2027 at a Glance"},
            {"type":"table","headers":["#","App","Best for","Platforms","Price "],"rows":[["1","YourHour","Screen-time tracking and digital wellbeing","Android, iPhone, Android TV","Free; iPhone Pro $1.99/month or $9.99/year"],["2","StayFree","Cross-device usage tracking","Android, iPhone, Windows, Mac, browser","Free; no paid plan listed"],["3","AppBlock","Scheduled and strict blocking","Android, iPhone, Chrome, Edge, Brave","Free with limits; Premium varies by region"],["4","Opal","Guided focus with a daily score","iPhone, Android, Mac","Free; Pro $19.99/month or $99.99/year"],["5","Regain","Students and exam preparation","Android, iPhone","Free; Pro price shown in app"]]},
            {"type":"text","content":"These apps aren't identical, and that's intentional. Each solves a slightly different time-management problem."},
            {"type":"text","content":"Now, let's look at them individually."},
            {"type":"heading","content":"1. YourHour: Best for Screen Time Tracking and Digital Wellbeing"},
            {"type":"text","content":"YourHour starts with awareness. It tracks screen time, sorts you into a usage level from Champion to Addicted based on your past seven days, and gives you tools to improve. On Android, a floating timer stays visible while you use other apps. You can also limit YouTube Shorts, Instagram Reels, Snapchat Spotlight and Facebook Reels without blocking the whole app. It reports 5 million+ downloads and a 4.4-star rating.","links":[{"text":"YourHour","href":"https://www.yourhourapp.com/"}]},
            {"type":"subheading","content":"Pros"},
            {"type":"list","items":["Daily, weekly and monthly reports on phones","Reel Blocker keeps messages and regular videos available","Mindful Pause and challenges on Android and iPhone","Core tracking works offline; Android usage data is processed on the device"]},
            {"type":"subheading","content":"Cons"},
            {"type":"list","items":["Reel Blocker and floating timer are Android only","No Mac app","The iPhone app needs iOS 18 or later"]},
            {"type":"text","content":"Best for: People who want to see their habit clearly before changing it."},
            {"type":"text","content":"Not ideal if: Most of your distraction happens on a laptop."},
            {"type":"text","content":"Example: You open Instagram to reply to a friend and lose 40 minutes to Reels. Set a daily Reels limit and keep your messages."},
            {"type":"text","content":"Pricing: Free to start. On iPhone, Pro costs $0.99 a week, $1.99 a month or $9.99 a year. Android prices are shown in the app."},
            {"type":"heading","content":"2. StayFree: best for screen time tracking across devices"},
            {"type":"text","content":"StayFree puts phone, computer and browser usage in one dashboard. You can block right away, schedule blocks, or cap time per day or per session. Its in-app blocking hides distracting parts of social media. It reports 30 million+ users and a 4.8-star rating from 250,000+ reviews.","links":[{"text":"StayFree","href":"https://stayfreeapps.com/"}]},
            {"type":"subheading","content":"Pros"},
            {"type":"list","items":["Widest platform coverage on this list","Detailed usage graphs","Several ways to set limits","No paid plan listed on its website"]},
            {"type":"subheading","content":"Cons"},
            {"type":"list","items":["Cross-device tracking means installing it on each device","Less of a coaching or motivation layer","Owned by Sensor Tower, a market data company, so read the privacy policy first"]},
            {"type":"text","content":"Best for: Professionals who switch between laptop and phone all day."},
            {"type":"text","content":"Not ideal if: You prefer your usage data to stay with one app on one device."},
            {"type":"text","content":"Example: You cut YouTube on your phone, then watch it on your laptop. A combined view shows the move."},
            {"type":"text","content":"Pricing: Free."},
            {"type":"heading","content":"3. AppBlock: best for scheduled, strict blocking"},
            {"type":"text","content":"AppBlock is built around profiles such as Work, Study and Sleep. They can start by time, day, location or Wi-Fi network. It blocks apps, websites, URLs and keywords, and its Strict Mode makes blocks much harder to undo. It reports a 4.86 average from 230,000+ ratings.","links":[{"text":"AppBlock","href":"https://appblock.app/"}]},
            {"type":"subheading","content":"Pros"},
            {"type":"list","items":["Flexible automatic schedules","Allowlist mode blocks everything except essentials","Adult content blocking","Works on phones and in desktop browsers"]},
            {"type":"subheading","content":"Cons"},
            {"type":"list","items":["Free limits are tight: on Android, 3 apps in Quick Block and 3 schedules","Free iPhone users get 2 schedules","Setting up profiles takes some time"]},
            {"type":"text","content":"Best for: People who know their distractions and want rules that run on their own."},
            {"type":"text","content":"Not ideal if: You mainly want rich analytics for free."},
            {"type":"text","content":"Example: Social apps lock automatically when your phone joins the office Wi-Fi."},
            {"type":"text","content":"Pricing: Free with limits. Premium comes as monthly, yearly or lifetime, with prices that vary by region."},
            {"type":"heading","content":"4. Opal: best for a polished focus system"},
            {"type":"text","content":"Opal combines blocking rules, a focus timer and a daily Opal Score that draws on sleep, focus and rest. Milestone gems reward consistency. It reports a 4.8 rating from 200,000+ ratings and an Apple Design Award in 2025. Opal also reports users save an average of 1 hour 23 minutes a day.","links":[{"text":"Opal","href":"https://opalapp.com/"}]},
            {"type":"subheading","content":"Pros"},
            {"type":"list","items":["Clean, motivating design","Free plan includes app blocking and 3 rules","Works on iPhone, Android and Mac","40% student discount on Pro"]},
            {"type":"subheading","content":"Cons"},
            {"type":"list","items":["The highest listed US price on this list","Hard Mode, Allow Only and unlimited rules need Pro","No Windows app"]},
            {"type":"text","content":"Best for: iPhone and Mac users who enjoy scores and rewards."},
            {"type":"text","content":"Not ideal if: You\u2019re on a tight budget or use Windows."},
            {"type":"text","content":"Example: A writer starts a focus session each morning and checks the score at night."},
            {"type":"text","content":"Pricing: Free with 3 rules. Pro is $19.99 a month, $99.99 a year or $399.99 once."},
            {"type":"heading","content":"5. Regain: best for students"},
            {"type":"text","content":"Regain is a study timer first. It blocks distracting apps and sites, offers a YouTube Study Mode for chosen channels, and has focus groups with leaderboards. It targets students preparing for exams such as JEE, NEET and UPSC. It reports 3 million+ students and 4.6 stars from 136,000 Google Play reviews.","links":[{"text":"Regain","href":"https://regainapp.ai/"}]},
            {"type":"subheading","content":"Pros"},
            {"type":"list","items":["Blocks Reels and Shorts while keeping messages usable","Study groups add accountability","Strict Mode stops you quitting or uninstalling mid-session","Free plan includes timer, blocking and screen time tracking insights"]},
            {"type":"subheading","content":"Cons"},
            {"type":"list","items":["Built for study, so less suited to office work","No desktop app","Some features need Pro; the store listing includes Pomodoro and focus music"]},
            {"type":"text","content":"Best for: Students who study better with a timer and company."},
            {"type":"text","content":"Not ideal if: You need to manage work across several devices."},
            {"type":"text","content":"Example: A NEET aspirant allows two biology channels on YouTube and blocks Shorts."},
            {"type":"text","content":"Pricing: Free core app. Pro price is shown in the app."},
            {"type":"heading","content":"How we compared these apps"},
            {"type":"text","content":"We reviewed each app by using it. We compared five things: tracking, blocking, platforms, free plan value and who the app suits. Ratings and user numbers are each company\u2019s own figures. Prices can change by region and date."},
            {"type":"heading","content":"Which app should you choose?"},
            {"type":"list","items":["\u201cI don\u2019t know where my time goes.\u201d Start with YourHour on your phone, or StayFree if you also use a computer.","\u201cI keep scrolling short videos.\u201d Try YourHour on Android, or Regain.","\u201cI ignore my own limits.\u201d Use AppBlock\u2019s Strict Mode or Opal\u2019s Hard Mode.","\u201cI can\u2019t sit down and study.\u201d Choose Regain."]},
            {"type":"text","content":"Start with one app. Running several blockers at once can create overlapping rules and permissions."},
            {"type":"heading","content":"Screen Time management mistakes to avoid"},
            {"type":"orderedList","items":["Blocking everything on day one. Begin with your two biggest distractions.","Tracking without acting. Review your week, then change one rule.","Setting unrealistic limits. Going from 6 hours to 1 rarely sticks. Cut 30 minutes first.","Forgetting what the time is for. Plan something to do with the hours you win back."]},
            {"type":"heading","content":"Final Thoughts"},
            {"type":"text","content":"Time management isn't about filling every minute of your day with work. It's about having enough control over your time to decide what deserves your attention."},
            {"type":"text","content":"Whether you want to understand your screen time habits, block distracting apps, create a study routine or protect your focus during work hours, the right app can make the process easier."},
            {"type":"text","content":"YourHour, StayFree, AppBlock, Opal and Regain each approach the problem differently. There's no single app that's perfect for everyone."},
            {"type":"text","content":"Start by identifying your biggest distraction, choose the tool that addresses it and give yourself time to build a routine around it."},
            {"type":"text","content":"Because the goal isn't to spend more time managing your time. It's to spend less time fighting distractions and more time doing what matters."},
        ],
    },
    20: {
        id: 20,
        title: "How to Create Healthy Screen Habits for Kids at Home",
        author: "Rahul Purswani",
        date: "December 30, 2026",
        category: "2026",
        image: "/yourhour-website-img/blog/kids-screen-habits-cover.webp",
        imageAlt: "android tv parental control",
        description: "healthy screen habits for kids",
        keywords: ["healthy screen habits for kids", "limit screen time", "screen time for kids", "parental controls for kids", "screen time parental control", "android tv parental control"],
        sections: [
            {"type":"text","content":"Kids don't come with a built-in screen-time manual."},
            {"type":"text","content":"Nobody hands you a guide explaining when your toddler should watch their first cartoon, how much gaming is too much, when a smartphone becomes necessary or how to stop YouTube from becoming the unofficial family babysitter."},
            {"type":"text","content":"And somewhere between online classes, video calls with grandparents, educational apps, and entertaining videos, screens have quietly become part of growing up."},
            {"type":"text","content":"Knowing how to operate a tablet is easy. Knowing when to put it down, what to watch, how to avoid distractions and how to balance online and offline life takes guidance."},
            {"type":"text","content":"And that guidance starts at home."},
            {"type":"text","content":"Creating healthy screen habits isn't about raising children who avoid technology. It's about creating an environment where children learn to use devices responsibly, enjoy activities beyond them and understand that being entertained doesn't always require a screen."},
            {"type":"heading","content":"Why Are Healthy Screen Habits Important for Children?"},
            {"type":"text","content":"Children learn about the world by exploring it. They need opportunities to play, talk, move, imagine, make mistakes and interact with people around them."},
            {"type":"text","content":"When screens start taking up too much space in their day, some of these everyday experiences can get pushed aside."},
            {"type":"text","content":"OSF HealthCare paediatrician Dr. Samina Yousuf, speaking about screen time for kids, says heavy or problematic screen use is associated with sleep difficulties, less physical activity and some emotional and behavioural concerns. When screens push out sleep, movement or homework, concentration can suffer too. The effects depend on the child, the content and how the device is used.","links":[{"text":"speaking about screen time for kids","href":"https://www.osfhealthcare.org/blog/kids-screen-time-how-much-is-too-much"}]},
            {"type":"text","content":"Here are the main areas to watch:"},
            {"type":"list","items":["Sleep: screen use close to bedtime can disrupt sleep, and sleepy kids are tired, irritable and find it harder to focus in class, according to NHG Health’s Institute of Mental Health.","Movement: more sitting often means less running, climbing and playing, which kids need to build motor skills.","Eyes: An ASG Eye Hospital study involving school-age children found that one hour of continuous smartphone gaming reduced their blinking rate and increased symptoms of eye discomfort. This is one reason to encourage regular breaks during screen use.","Connection: young children learn communication, taking turns and empathy through face-to-face play and conversation, which screens can’t replace."],"links":[{"text":"NHG Health’s Institute of Mental Health","href":"https://www.nhghealth.com.sg/find-care/HealthLibrary/imh-screen-time-how-can-parents-support"},{"text":"ASG Eye Hospital","href":"https://www.asgeyehospital.com/blog/8-tips-for-parents-to-support-healthy-screen-habits-for-children/"}]},
            {"type":"text","content":"And it starts young. The Human Performance Resource Center notes that regular exposure to digital media can begin when babies are just 4 months old.","links":[{"text":"just 4 months old","href":"https://www.hprc-online.org/social-fitness/family-optimization/how-build-healthy-screen-habits-kids-and-teens"}]},
            {"type":"heading","content":"10 Practical Ways to Create Healthy Screen Habits for Kids at Home"},
            {"type":"subheading","content":"1. Start With Yourself"},
            {"type":"text","content":"Here's a question worth asking yourself:"},
            {"type":"text","content":"How often do you tell your child to put their phone away while checking your own notifications?"},
            {"type":"text","content":"Children notice these things. A St. Louis Children's Hospital article highlights how important it is for parents to model healthy phone behaviour. They see when you scroll during conversations, check messages at dinner or reach for your phone the moment you have nothing to do. And they learn from what you do far more than what you say.","links":[{"text":"St. Louis Children's Hospital article","href":"https://www.stlouischildrens.org/health-resources/pulse/how-parents-can-model-healthy-phone-habits-kids"}]},
            {"type":"text","content":"Try these small changes:"},
            {"type":"list","items":["Keep your phone away during family meals.","Avoid checking notifications while your child is talking.","Set aside some time every day when the entire family is offline.","Don't scroll just because you're bored.","Explain when you're using your phone for something important, then put it away when you're done."]},
            {"type":"subheading","content":"2. Set Screen Time Rules That Match Your Child's Age"},
            {"type":"text","content":"A toddler and a 12-year-old don't need the same screen-time rules."},
            {"type":"text","content":"A younger child needs more supervision and help choosing content. An older child may need more independence, but also needs guidance around gaming, social media, online safety and distractions."},
            {"type":"text","content":"Then, How Much Screen Time Is Okay for Kids? "},
            {"type":"text","content":"Start by considering your child's age, daily routine, school requirements and interests."},
            {"type":"table","headers":["Age group","What parents can focus on"],"rows":[["Babies under 18 months","Prioritise face-to-face interaction and hands-on play. Avoid routine screen use, apart from activities such as video calls with an adult."],["18–24 months","If introducing digital media, choose high-quality content and watch or interact together."],["2–5 years","Keep entertainment screen time limited, choose age-appropriate content and participate in viewing where possible. Around one hour a day is a commonly used starting point, not a universal target."],["6–12 years","Create consistent boundaries around entertainment, gaming and videos while protecting homework, sleep, physical activity and friendships."],["Teenagers","Involve them in setting reasonable limits. Discuss social media, online safety, privacy, gaming and responsible device use."]]},
            {"type":"text","content":"These are broad guidelines, not a substitute for advice tailored to your child. "},
            {"type":"text","content":"The important thing is to avoid treating every type of screen time equally. A school assignment, a video call with grandparents, and an endless stream of entertainment videos aren't the same activity."},
            {"type":"subheading","content":"3. Create Screen-Free Zones at Home"},
            {"type":"text","content":"One of the easiest ways to manage screen use is to decide where screens simply don't belong."},
            {"type":"text","content":"Instead of constantly telling your child to put their device away, create spaces where everyone follows the same rule."},
            {"type":"list","items":["Meals: put devices away, including yours.","Bedrooms: keep phones, tablets and TVs out of bedrooms overnight.","Before bed: avoid recreational screens for at least an hour before bedtime. Some experts suggest up to two hours.","Family time: pick a regular screen-free window, such as Sunday afternoon."]},
            {"type":"subheading","content":"4. Follow a Screen Time Routine Instead of Giving Unlimited Access"},
            {"type":"text","content":"\"Whenever you want\" is probably the easiest screen-time rule to follow—until you realise it has become the default routine."},
            {"type":"text","content":"Plan a simple routine on what screen time for kids looks like in your home: which devices, when, where, and for what."},
            {"type":"text","content":"Children benefit from knowing when they can watch television, play games, or use a tablet. A predictable schedule also makes transitions easier because screen time doesn't feel like an activity that can continue indefinitely."},
            {"type":"subheading","content":"5. Turn Off Autoplay and Unnecessary Notifications"},
            {"type":"text","content":"Autoplay, endless scrolling, and notifications are built to keep users watching. That’s why managing screen use isn’t only a matter of your child’s willpower or your discipline. Switching off autoplay and non-essential alerts removes some of the pull, and it’s a five-minute job."},
            {"type":"subheading","content":"6. Watch Together and Choose Quality Content"},
            {"type":"text","content":"Not all screen time is equal. Watching a creative tutorial, attending an online class, video-calling a relative and watching random videos for an hour are very different experiences."},
            {"type":"text","content":"Instead of focusing only on the clock, pay attention to the content too."},
            {"type":"text","content":"For younger children, choose age-appropriate, high-quality content and watch together when you can. Watching with your kids gives you chances to talk about what you’re viewing, helps young children build language skills and lets you check that the content suits their age. Keep background TV off when no one is watching, and stick to one screen at a time. "},
            {"type":"subheading","content":"7. Make Offline Activities More Interesting Than Another Video"},
            {"type":"text","content":"Taking away a device without offering another activity can make screen-free time feel like punishment. Instead, make offline activities something your child can genuinely look forward to."},
            {"type":"text","content":"Here are a few ideas to try at home:"},
            {"type":"list","items":["For creative kids: Drawing, painting, colouring, clay modelling or DIY crafts.","For curious kids: Simple science experiments, puzzles, building blocks or indoor treasure hunts.","For active kids: Dancing, skipping, yoga, indoor obstacle courses or outdoor games.","For little readers: Picture books, bedtime stories, comic books or a family reading challenge.","For family time: Board games, cooking together, gardening or a weekend activity."]},
            {"type":"text","content":"You can even create an \"I'm bored\" jar. Write different activities on small pieces of paper, put them in a jar and let your child pick one whenever they're looking for something to do."},
            {"type":"subheading","content":"8. Don’t Use Screens as the Default Calm-Down Tool"},
            {"type":"text","content":"It’s tempting to hand over a tablet when your child is upset or cranky. The HPRC warns that kids may start to rely on a device to cope instead of building their own emotional regulation skills. Try coaching their feelings with a hug, a chat or a short walk instead, and save screens for planned moments."},
            {"type":"subheading","content":"9. Talk About What They Watch, Play, and Do Online"},
            {"type":"text","content":"As kids grow older, simply setting rules may not be enough. They also need to understand why those rules exist. Instead of saying, \"You've watched too much. Give me your phone,\" try having a conversation."},
            {"type":"text","content":"Ask questions such as:"},
            {"type":"list","items":["What do you enjoy doing on your phone or tablet?","What do you think is a reasonable time for gaming?","Is there anything online that has made you uncomfortable?","What would you like to do instead of watching videos sometimes?"]},
            {"type":"text","content":"Listen to their answers. You may discover that your child uses a device to relax after school, connect with friends or enjoy a particular hobby."},
            {"type":"text","content":"That doesn't mean every request for more screen time for kids needs to be approved. It means your child gets to understand the reasoning behind the boundaries."},
            {"type":"subheading","content":"10. Use Parental Controls for Kids to Make Screen Time Rules Easier to Follow"},
            {"type":"text","content":"Let's be honest. You can't always sit beside your child and monitor every video they watch or every minute they spend on a device. "},
            {"type":"text","content":"Depending on the device, you can use built-in settings or dedicated apps to:"},
            {"type":"list","items":["Set daily screen-time limits.","Restrict access to selected apps.","Monitor device usage.","Apply age-appropriate content restrictions."]},
            {"type":"text","content":"For example, Android devices offer Family Link, while Apple devices include Screen Time settings. Streaming platforms and gaming services may also have their own screen time parental controls for kids."},
            {"type":"minorHeading","content":"Managing Screen Time on the Family TV with YourHour Android TV Parental Control"},
            {"type":"text","content":"Phones and tablets aren't the only screens you need to think about. The television in the living room can quietly become another source of unlimited screen time."},
            {"type":"text","content":"If your family uses an Android TV, YourHour Android TV parental control is designed to help manage viewing time on the big screen.","links":[{"text":"YourHour Android TV","href":"https://www.yourhourapp.com/yourhour-tv"}]},
            {"type":"text","content":"Install YourHour on your TV, allow permissions, then pair it from your phone (Settings, Pair TV App). "},
            {"type":"text","content":"Here's what parents can do with it:"},
            {"type":"list","items":["Set app-specific daily limits: Choose apps such as YouTube or Netflix and assign a daily usage limit. ","Automatically lock apps when the limit is reached: Once the allotted time is over, a full-screen lock appears to stop further viewing.","Manage extensions remotely: If your child wants extra time, they can request an extension on the TV. You receive a notification on your phone and can approve or deny it.","Protect settings with a parental PIN: Only a parent with the PIN can authorise continued access after the limit is reached. ","Track viewing habits: Check daily and weekly usage summaries to understand which apps are being used most."]},
            {"type":"text","content":"You can install YourHour on your Android TV, pair it with your phone and set limits for the apps you want to manage."},
            {"type":"heading","content":"Your Weekend Setup: 6 Steps, About an Hour"},
            {"type":"orderedList","items":["Hold a short family meeting and explain why you’re making changes.","Agree on two or three screen-free zones or times, such as meals and bedrooms.","Turn off autoplay and non-essential notifications on the main devices.","Set daily limits on your child’s most-used apps. If you use a screen time control app, set it up now.","Set up parental controls on the TV and pick a PIN your child doesn’t know.","Plan one fun screen-free activity for the weekend, and join in."]},
            {"type":"heading","content":"Final Thoughts"},
            {"type":"text","content":"Healthy screen habits for kids aren’t built with a single rule or a clever app. They’re built in small, boring, repeated moments: the phone that goes in the drawer at dinner, the TV that stops at the agreed time, the question you ask about the game they’re playing."},
            {"type":"text","content":"Pick one or two steps from this guide and start this weekend. And the next time you’re at the dinner table, try something radical: put your phone away first. Your kids will notice."},
        ],
    },
    19: {
        id: 19,
        title: "How to Reduce Screen Time Without Deleting Your Favourite Apps?",
        author: "Lakhan Panwar",
        date: "December 29, 2026",
        category: "2026",
        image: "/yourhour-website-img/blog/screen-time-cover.webp",
        imageAlt: "How to Reduce Screen Time | Screen Time in Android | Limit Screen Time | Screen Time Tracker App",
        description: "Learn how to reduce screen time without deleting your favourite apps. 7 steps for Android and iPhone: limits, focus mode, notifications and more.",
        keywords: ["limit screen time", "screen time tracker app", "app to limit phone use", "screen time in Android", "focus app", "productivity app"],
        sections: [
            {"type":"text","content":"Imagine a restaurant that puts the dessert counter at the front door, at eye level, with free samples on a loop. Then it hands you a diet plan."},
            {"type":"text","content":"That\u2019s your phone\u2019s home screen. Brightly coloured, endlessly rewarding and designed to be opened without thinking. So when we say \u201cjust use your phone less,\u201d it\u2019s no wonder it doesn\u2019t stick."},
            {"type":"text","content":"The usual fix is drastic: delete Instagram, delete YouTube, delete everything fun and become a monk. It lasts until you need to send a friend a meme, check a lecture or look up a recipe. Then the apps are back, and so is the guilt."},
            {"type":"text","content":"There\u2019s a better way. This guide shows you how to reduce screen time without deleting a single app, by changing your setup instead of your personality. It works on Android and iPhone, and you can finish the basics in 15 minutes."},
            {"type":"heading","content":"Why Deleting Apps Rarely Works (and What to Do Instead)"},
            {"type":"text","content":"Your apps aren\u2019t the enemy. YouTube is where you learn, WhatsApp is where your family lives and Instagram is where your friends share the good stuff. Deleting them removes the useful parts along with the time-wasters, and most people reinstall within days."},
            {"type":"text","content":"The real problem is the setup around those apps: frictionless access, constant notifications and no boundaries. Fix those, and you keep what you love and lose the mindless hours."},
            {"type":"text","content":"You\u2019re also not alone in wanting to. According to a Pew Research Center survey from 2026, more than half of US adults say they spend too much time on their phones.","links":[{"text":"Pew Research Center survey from 2026","href":"https://theprint.in/feature/over-half-of-americans-polled-say-they-are-spending-too-much-time-on-their-phones-pew-finds/3031508/"}]},
            {"type":"heading","content":"Step 1: Find Your Top 3 Time-Drainers"},
            {"type":"text","content":"Before you change anything, find out where your time actually goes. Chances are, most of it comes from just two to four apps, usually a short-video app, a social feed or a game."},
            {"type":"text","content":"Check your screen time in Android: open Settings, tap Digital Wellbeing & parental controls and open the dashboard. You\u2019ll see your daily usage, notifications and how often you unlock your phone."},
            {"type":"text","content":"On iPhone: open Settings, then Screen Time, and look at the last seven days."},
            {"type":"text","content":"If you want more detail, such as trends over time or per-app breakdowns, a screen time tracker app can do it more clearly than the built-in tools."},
            {"type":"text","content":"Try this: write down your top three apps and a guess for how much time you spend on each. Then compare. The gap is usually humbling, and it\u2019s your best motivation."},
            {"type":"heading","content":"Step 2: Silence the Algorithm, Keep the Humans"},
            {"type":"text","content":"Notifications are the biggest reason you pick up your phone when you didn\u2019t plan to. So keep alerts for real people, such as calls, messages from family and calendar reminders, and switch off alerts from algorithms: likes, follower updates, trending videos, shopping promos, and news banners."},
            {"type":"text","content":"As one Android user found when cutting down screen time without giving up favourite apps, muting likes, comments, group chats, and promotional alerts stopped a lot of mindless pickups. Every buzz you remove is one less invitation to open an app."},
            {"type":"image","src":"/yourhour-website-img/blog/screen-time-notifications.webp","alt":"Notifications muted to reduce screen time"},
            {"type":"heading","content":"Step 3: Rearrange Your Home Screen (Make the Good Stuff Easy)"},
            {"type":"text","content":"Your home screen decides what you open without thinking. So put your tools first and your time-drainers a few swipes away."},
            {"type":"list","items":["Front and centre: messages, calendar, maps, email and your favourite productivity app, such as notes or a to-do list.","Second or third page, inside a folder: the apps from your top-three list."]},
            {"type":"text","content":"That extra swipe and tap is a tiny bit of friction, but it\u2019s often enough to make you ask, \u201cDo I actually want this?\u201d A Medium writer who cut their screen time by more than half in two weeks described this as the first change that worked, and also made their phone visually duller with a plain wallpaper.","links":[{"text":"cut their screen time by more than half in two weeks","href":"https://medium.com/@tanushwrites/how-i-cut-my-phone-screen-time-in-half-without-deleting-any-apps-e87b4584a1a5"}]},
            {"type":"image","src":"/yourhour-website-img/blog/screen-time-home-screen.webp","alt":"Home screen arranged for more intentional phone use"},
            {"type":"heading","content":"Step 4: Limit Screen Time With Rules That Fight Back"},
            {"type":"text","content":"This is where most people give up, because phone limits are easy to ignore. The trick is to set limits that are realistic and a little hard to dismiss."},
            {"type":"text","content":"Set a goal and limits together. A daily total goal, such as \u201cunder three hours\u201d, is a score to beat. Then add limits only for your top-three apps, so you don\u2019t drown in rules. Check your number each night and write it down. It feels more like a game than a punishment."},
            {"type":"text","content":"Set the timers:"},
            {"type":"list","items":["Android: in Digital Wellbeing, tap the hourglass next to an app and set a daily timer. When time is up, the app is paused until the next day.","iPhone: go to Settings, then Screen Time, then App Limits, and add a limit for the app."]},
            {"type":"text","content":"Make it harder to skip. On iPhone, the Ignore Limit button lets you override a limit with one tap, so turn on Block at End of Limit and set a Screen Time passcode that someone else chooses. On Android, ask yourself honestly whether you override the timer every time. If you do, a stricter app (see below) might serve you better."},
            {"type":"text","content":"Start gently. Set your first limit a little below your current usage, then trim it each week. Cutting from three hours to thirty minutes overnight is how limits get abandoned by Wednesday."},
            {"type":"image","src":"/yourhour-website-img/blog/screen-time-app-limits.webp","alt":"App limits used to manage screen time"},
            {"type":"heading","content":"Step 5: Protect Your Best Hours With a Focus Schedule"},
            {"type":"text","content":"A daily cap says how much you can use. A focus schedule says when. For most people, unwanted screen time happens in a few predictable windows: the middle of a work or study block, the couch after dinner and the last hour before sleep."},
            {"type":"text","content":"So protect those windows instead of micro-managing your willpower all day:"},
            {"type":"list","items":["Morning or afternoon work and study block: pause your distracting apps for 60 to 90 minutes.","Dinner and family time: keep the phone out of reach.","Bedtime: set an automatic wind-down for the final hour."]},
            {"type":"text","content":"On Android, use Focus mode in Digital Wellbeing: choose the apps to pause, then set a schedule. Your work apps, calls and messages stay available. On iPhone, use Focus modes or Downtime with a set schedule."},
            {"type":"text","content":"If you want a stronger version, a dedicated focus app can pause or block chosen apps on a schedule and make it harder to switch the block off."},
            {"type":"heading","content":"Step 6: Replace the Scroll, Don\u2019t Just Remove It"},
            {"type":"text","content":"If you take away a habit without replacing it, your thumb will find its way back. Pick one scroll habit and give it a better home."},
            {"type":"list","items":["Morning in bed? Swap Instagram for a five-minute podcast or a few pages of a book.","Boredom in a queue? Use a notes app to jot down one thing you\u2019re grateful for, or just look around.","Couch after dinner? Put a puzzle, a guitar or a sketchbook within reach."]},
            {"type":"text","content":"The goal isn\u2019t to be productive every second. It\u2019s to make the first thing your hand does an intentional choice."},
            {"type":"heading","content":"Step 7: Create Screen-Free Zones"},
            {"type":"text","content":"At some point, the best way to use your phone less is to be physically away from it. Pick two or three screen-free zones:"},
            {"type":"list","items":["The first 30 minutes after waking up.","Meals.","Bed. Charge your phone outside the bedroom and use a basic alarm clock."]},
            {"type":"text","content":"It\u2019s a simple change, but it can help you sleep better and start your day without a notification pile-up."},
            {"type":"image","src":"/yourhour-website-img/blog/screen-time-phone-free-zones.webp","alt":"Phone-free zones for healthier screen habits"},
            {"type":"heading","content":"Android vs iOS: A Quick Cheat Sheet"},
            {"type":"table","headers":["Task","Android","iOS"],"rows":[["See your usage","Settings, Digital Wellbeing & parental controls, Dashboard","Settings, Screen Time"],["Limit an app","Tap the hourglass next to the app and set a timer","Screen Time, App Limits, Add Limit"],["Make limits harder to skip","Use a stricter app with a lock mode","Turn on Block at End of Limit and add a passcode"],["Pause distractions on a schedule","Focus mode, set a schedule","Focus modes or Downtime"],["Wind down before bed","Bedtime mode","Sleep Focus"]]},
            {"type":"text","content":"Menu names differ slightly between phone makers and software versions, so use the search bar in Settings if you can\u2019t find an option."},
            {"type":"heading","content":"Do You Need an App to Limit Phone Use?"},
            {"type":"text","content":"Start with what\u2019s already on your phone. If the built-in tools work for you, you\u2019re done. But if you keep tapping \u201cignore limit\u201d, or you want a clearer picture of your habits, an app to limit phone use can add the missing feedback and friction."},
            {"type":"text","content":"A screen time tracker app can make this process easier by showing your daily usage, app-wise breakdowns and weekly trends in one place."},
            {"type":"text","content":"For example, YourHour app helps you understand your phone habits through screen-time reports and usage insights. You can review how much time you spend on different apps, identify patterns and gradually work towards more intentional phone use. Feature availability varies by platform, so here\u2019s what you get on each.","links":[{"text":"YourHour app","href":"https://www.yourhourapp.com/"}]},
            {"type":"subheading","content":"YourHour on Android"},
            {"type":"text","content":"On Android, YourHour goes beyond tracking and helps you act on what you find:","links":[{"text":"Android","href":"https://www.yourhourapp.com/yourhour-features"}]},
            {"type":"list","items":["Usage reports and insights: see how much time you spend on each app and spot patterns over time.","App usage limits: set daily limits on your biggest time-drainers.","Strict Mode: locks an app once its daily limit is reached.","Short Video Blocker: helps manage time spent watching Reels and Shorts without blocking the entire social media app."]},
            {"type":"text","content":"Best for: people who want stronger friction, not just reminders."},
            {"type":"text","content":"Good to know: Strict Mode and the Short Video Blocker are currently Android only."},
            {"type":"subheading","content":"YourHour on iPhone"},
            {"type":"text","content":"On iPhone, YourHour focuses on awareness and mindful habits. It\u2019s free to download, and it offers:","links":[{"text":"iPhone","href":"https://www.yourhourapp.com/yourhour-ios"}]},
            {"type":"list","items":["Usage reports and insights: daily, weekly and monthly reports of your screen time and pickups, with charts and the apps behind your usage.","Addiction Level Meter: based on your average daily usage over the past seven days, it shows one of six levels, from Champion to Addicted.","Mindful Pause: set up a pause for a chosen app with a personal automation in Apple\u2019s Shortcuts app.","Curated challenges: pick a No Phone break, fast from an app or set an App Diet limit to use a chosen app more intentionally."]},
            {"type":"text","content":"Best for: people who want to understand and change their habits without hard locks."},
            {"type":"text","content":"Good to know: for firmer limits on iPhone, add Screen Time\u2019s App Limits with Block at End of Limit (see Step 4)."},
            {"type":"text","content":"The important thing is to use tracking as feedback, not as a reason to feel guilty about a particular day\u2019s numbers. If your screen time hasn\u2019t changed much, look at which habit is still getting in the way and adjust one thing at a time."},
            {"type":"heading","content":"Your 15-Minute Setup Checklist"},
            {"type":"orderedList","items":["Open your screen time dashboard and note your top three apps.","Turn off notifications from algorithms, and keep alerts from people.","Move your top-three apps to a folder on the second or third page.","Set a limit on one app, a little below your current usage.","Switch on a focus schedule for your most important block of the day.","Pick one screen-free zone, such as the bedroom.","Write down tonight\u2019s total screen time. Repeat tomorrow."]},
            {"type":"heading","content":"Common Mistakes to Avoid"},
            {"type":"list","items":["Setting too many limits at once. Start with your top three apps, not twenty.","Setting limits you\u2019ll obviously ignore. If you aim for 20 minutes and you use 3 hours, you\u2019ll quit. Step down gradually.","Treating the number as the goal. Time spent studying, working or creating is not the same as mindless scrolling. Look at what you\u2019re doing, not just how long.","Relying on willpower. Make the healthy choice the easy one, with friction, schedules and locks.","Going all-or-nothing. One slip doesn\u2019t cancel your progress. Pick up again tomorrow."]},
            {"type":"heading","content":"Final Thoughts"},
            {"type":"text","content":"You don\u2019t have to break up with your favourite apps. You just have to stop letting them run the restaurant. Move the dessert counter to the back, put a lock on the freezer and keep the good stuff close."},
            {"type":"text","content":"Pick two steps from this guide today, such as notifications and one limit, and try them for a week. Then add more. Small changes beat dramatic purges every time."},
        ],
    },
};
