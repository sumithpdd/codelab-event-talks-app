const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

const talksData = [
    {
        title: "Scaling LLMs: Beyond the Basics",
        speakers: ["Dr. Sarah Chen", "Marcus Thorne"],
        categories: ["AI", "LLM", "Scale"],
        description: "Explore advanced techniques for fine-tuning and deploying large language models in production environments."
    },
    {
        title: "The Future of WebAssembly",
        speakers: ["Elena Rodriguez"],
        categories: ["Wasm", "Performance", "Web"],
        description: "How WebAssembly is evolving to handle complex computational tasks directly in the browser."
    },
    {
        title: "Architecting Distributed Systems",
        speakers: ["James Wilson"],
        categories: ["Cloud", "Backend", "Systems"],
        description: "Best practices for building resilient, fault-tolerant distributed services at scale."
    },
    {
        title: "Advanced TypeScript Patterns",
        speakers: ["Sophia Lee", "David Kim"],
        categories: ["TypeScript", "Frontend"],
        description: "Deep dive into conditional types, mapped types, and advanced generic patterns for safer code."
    },
    {
        title: "CSS Performance at Scale",
        speakers: ["Oliver Brown"],
        categories: ["CSS", "Frontend", "Perf"],
        description: "Optimizing style calculations and layout rendering for data-heavy enterprise applications."
    },
    {
        title: "Cloud Native Observability",
        speakers: ["Maria Garcia"],
        categories: ["Cloud", "DevOps", "AI"],
        description: "Leveraging AI-driven insights to monitor and debug complex Kubernetes clusters in real-time."
    }
];

function calculateSchedule() {
    const schedule = [];
    const startTime = new Date();
    startTime.setHours(10, 0, 0, 0);

    let currentTime = new Date(startTime);

    for (let i = 0; i < talksData.length; i++) {
        // Add talk
        const talkStart = new Date(currentTime);
        const talkEnd = new Date(currentTime.getTime() + 60 * 60 * 1000);
        
        schedule.push({
            type: 'talk',
            startTime: talkStart.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
            endTime: talkEnd.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
            ...talksData[i]
        });

        currentTime = new Date(talkEnd.getTime());

        // Lunch break after 3rd talk
        if (i === 2) {
            const lunchStart = new Date(currentTime);
            const lunchEnd = new Date(currentTime.getTime() + 60 * 60 * 1000);
            schedule.push({
                type: 'break',
                title: 'Lunch Break',
                startTime: lunchStart.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
                endTime: lunchEnd.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
            });
            currentTime = new Date(lunchEnd.getTime());
        } else if (i < talksData.length - 1) {
            // 10 minute transition
            currentTime = new Date(currentTime.getTime() + 10 * 60 * 1000);
        }
    }
    return schedule;
}

app.get('/api/schedule', (req, res) => {
    const { category } = req.query;
    let schedule = calculateSchedule();

    if (category) {
        const lowerCategory = category.toLowerCase();
        schedule = schedule.filter(item => {
            if (item.type === 'break') return true; // Always show breaks
            return item.categories.some(cat => cat.toLowerCase().includes(lowerCategory)) ||
                   item.title.toLowerCase().includes(lowerCategory);
        });
    }

    res.json(schedule);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
