const metricsTreeData = {
    "name": "💰 Monthly Revenue",
    "type": "root",
    "desc": "= Monthly Completed Orders × Avg Order Value",
    "children": [
        {
            "name": "🛍️ Monthly Total Orders",
            "type": "pillar",
            "desc": "Shopping Team Focus",
            "children": [
                {
                    "name": "Qualified Traffic",
                    "desc": "Marketing + SEO"
                },
                {
                    "name": "Shopping Funnel CR",
                    "desc": "Sessions → Order"
                },
                {
                    "name": "Inventory Volume & Variety",
                    "desc": "Purchasing + Content",
                    "children": [
                        {
                            "name": "Content & Syarah Ops",
                            "desc": "Pipeline from Inspection to Live Listing",
                            "children": [
                                {
                                    "name": "Monthly Posted/Listed Vehicles",
                                    "desc": "North Star for Content & Ops",
                                    "children": [
                                        {
                                            "name": "Inspection",
                                            "children": [
                                                { "name": "Volume Drivers", "children": [{"name": "Active Headcount"}, {"name": "Utilization Rate"}, {"name": "Assignments/Day"}] },
                                                { "name": "Speed Drivers", "children": [{"name": "Time to Inspect"}, {"name": "Transit Time"}, {"name": "Offline Sync Delay"}] },
                                                { "name": "Quality Drivers", "children": [{"name": "Defect Miss Rate"}, {"name": "Grade Accuracy"}, {"name": "First-Pass Acceptance Rate"}] }
                                            ]
                                        },
                                        {
                                            "name": "Photography",
                                            "children": [
                                                { "name": "Volume Drivers", "children": [{"name": "Active Headcount"}, {"name": "Camera Uptime"}, {"name": "Cars Captured/Day"}] },
                                                { "name": "Speed Drivers", "children": [{"name": "Time to Capture"}, {"name": "Upload Speed"}, {"name": "Prep Delay"}] },
                                                { "name": "Quality Drivers", "children": [{"name": "First-Pass Approval Rate"}, {"name": "Rejection Rate"}, {"name": "360° Spin Success"}] }
                                            ]
                                        },
                                        {
                                            "name": "Moderation",
                                            "children": [
                                                { "name": "Volume Drivers", "children": [{"name": "Active Headcount"}, {"name": "Reviews/Hour"}, {"name": "Backlog Size"}] },
                                                { "name": "Speed Drivers", "children": [{"name": "Time to Review"}, {"name": "Queue Aging"}, {"name": "Time to Adjudicate"}] },
                                                { "name": "Quality Drivers", "children": [{"name": "Post-Publish Error Rate"}, {"name": "VIN/Spec Mismatch"}, {"name": "Auth. Update Turnaround"}] }
                                            ]
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "name": "📦 Order→Completed CR",
            "type": "pillar",
            "desc": "Completion Rate Drivers (⭐ 5-Star)",
            "children": [
                {
                    "name": "🚗 Vehicle Quality",
                    "desc": "Content + Workshop + Purchasing"
                },
                {
                    "name": "🚚 Delivery Speed",
                    "desc": "Warehouse + Workshop + Logistics"
                },
                {
                    "name": "🤝 Purchase Experience",
                    "desc": "Sales + Financing + Operations"
                },
                {
                    "name": "🎧 Post-Delivery Support",
                    "desc": "CS + Returns & Warranty"
                }
            ]
        },
        {
            "name": "💵 Avg Order Value & VAS",
            "type": "pillar",
            "desc": "Revenue per transaction & Attachments",
            "children": [
                {
                    "name": "Inventory Mix",
                    "desc": "New vs Used, Segments (Purchasing + Content)"
                },
                {
                    "name": "Pricing Strategy",
                    "desc": "Purchasing"
                },
                {
                    "name": "Value-Add Services (VAS)",
                    "desc": "Accessories + Warranty + Oil Coupons",
                    "children": [
                        { "name": "Accessories Attach Rate & Value", "desc": "Sales, Purchasing, Accounting" },
                        { "name": "Warranty Attach Rate & Value", "desc": "Returns & Warranty, Sales, Accounting" },
                        { "name": "Oil Coupons Attach Rate & Value", "desc": "Sales, Purchasing, Accounting" }
                    ]
                }
            ]
        },
        {
            "name": "🧾 Revenue Integrity",
            "type": "pillar",
            "desc": "= Invoice Accuracy × VAT Compliance",
            "children": [
                {
                    "name": "Accounting Levers",
                    "desc": "VAT rules + ERP data integrity"
                }
            ]
        }
    ]
};
