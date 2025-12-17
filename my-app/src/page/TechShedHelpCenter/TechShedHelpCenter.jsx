import React, { useState } from "react";
import "./TechShedHelpCenter.css";
import {
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Typography,
    TextField,
    Box,
    Tabs,
    Tab,
    IconButton
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LinkIcon from "@mui/icons-material/Link";

const TechShedHelpCenter = () => {
    const [tabValue, setTabValue] = useState(0);
    const [searchTerm, setSearchTerm] = useState("");

    // FAQ massivləri
    const generalFaqs = [
        { q: "What is an FAQ section?", a: "An FAQ section can be used to quickly answer common questions..." },
        { q: "Why do FAQs matter?", a: "FAQs are a great way to help site visitors find quick answers to common questions about your business and create a better navigation experience." },
        { q: "Where can I add my FAQs?", a: "FAQs help reduce repetitive questions and improve user experience." }
    ];

    const setupFaqs = [
        { q: "Where can I add my FAQs?", a: "You can add FAQs on your website’s dedicated FAQ page or within product/service sections." },
        { q: "Can I insert an image, video, or GIF in my FAQ?", a: "Yes. To add media follow these steps: 1. Manage FAQs from your site dashboard or in the Editor. 2. Create a new FAQ or edit an existing one. 3. From the answer text box click on the video, image or GIF icon. 4. Add media from your library and save." },
        { q: "How do I edit or remove the 'Frequently Asked Questions' title?", a: "You can edit the title from the FAQ 'Settings' tab in the Editor. To remove the title from your mobile app go to the 'Site & App' tab in your Owner's app and customize." }
    ];

    // Filter funksiyası
    const filterFaqs = (faqs) =>
        faqs.filter(faq => faq.q.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="TechShedHelpCenter-container">
            <div className="TechShedHelpCenter-main">

                <h1>TechShed Help Center</h1>

                <Box sx={{ maxWidth: 600, margin: "auto", padding: 2 }}>
                    <Typography variant="h4" gutterBottom>
                        Frequently Asked Questions
                    </Typography>

                    {/* Tabs */}
                    <Tabs
                        value={tabValue}
                        onChange={(e, newValue) => setTabValue(newValue)}
                        centered
                        sx={{ marginBottom: 3 }}
                    >
                        <Tab label="General" />
                        <Tab label="Setting up FAQs" />
                    </Tabs>

                    {/* Search bar */}
                    <TextField
                        fullWidth
                        placeholder="Looking for something?"
                        variant="outlined"
                        sx={{ marginBottom: 3 }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    {/* General FAQs */}
                    {tabValue === 0 &&
                        filterFaqs(generalFaqs).map((faq, i) => (
                            <Accordion key={i} className="customAccordion">
                                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                    <Typography>{faq.q}</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography>{faq.a}</Typography>
                                    <Box sx={{ display: "flex", gap: 1, marginTop: 2 }}>
                                        <IconButton><FacebookIcon /></IconButton>
                                        <IconButton><TwitterIcon /></IconButton>
                                        <IconButton><LinkedInIcon /></IconButton>
                                        <IconButton><LinkIcon /></IconButton>
                                    </Box>
                                </AccordionDetails>
                            </Accordion>
                        ))}

                    {/* Setting up FAQs */}
                    {tabValue === 1 &&
                        filterFaqs(setupFaqs).map((faq, i) => (
                            <Accordion key={i} className="customAccordion">
                                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                    <Typography>{faq.q}</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography>{faq.a}</Typography>
                                    <Box sx={{ display: "flex", gap: 1, marginTop: 2 }}>
                                        <IconButton><FacebookIcon /></IconButton>
                                        <IconButton><TwitterIcon /></IconButton>
                                        <IconButton><LinkedInIcon /></IconButton>
                                        <IconButton><LinkIcon /></IconButton>
                                    </Box>
                                </AccordionDetails>
                            </Accordion>
                        ))}
                </Box>
            </div>
        </div>
    );
};

export default TechShedHelpCenter;