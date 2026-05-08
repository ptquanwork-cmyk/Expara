document.addEventListener('DOMContentLoaded', () => {
    // Navigation Logic
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.view-section');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');
            
            // Hide all sections
            sections.forEach(sec => sec.classList.remove('active'));
            
            // Show target section
            const targetId = item.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if(targetSection) {
                targetSection.classList.add('active');
                
                // If it's section 1, render the chart
                if(targetId === 'section1' && !window.radarChartRendered) {
                    renderSection1Content();
                }
                // If it's section 2, render the content
                if(targetId === 'section2' && !window.sec2Rendered) {
                    renderSection2Content();
                }
            }
        });
    });

    function renderSection1Content() {
        const sec1 = document.getElementById('section1');
        
        // Build the layout dynamically
        sec1.innerHTML += `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 24px;">
                <div class="glass-panel">
                    <h3>Startup Evaluation: Kamereo</h3>
                    <p class="mt-2" style="color: var(--text-secondary); font-size: 0.9rem;">
                        A B2B food sourcing platform in Vietnam. Evaluating based on the 4Ts Framework.
                    </p>
                    <div style="margin-top: 24px; height: 300px; display: flex; justify-content: center;">
                        <canvas id="startupRadarChart"></canvas>
                    </div>
                </div>
                <div class="glass-panel">
                    <h3>Due Diligence Questions</h3>
                    <ul style="margin-top: 16px; padding-left: 20px; color: var(--text-secondary); display: flex; flex-direction: column; gap: 12px;">
                        <li><strong>Unit Economics:</strong> What is the current CAC to LTV ratio, and how has it evolved over the last 12 months?</li>
                        <li><strong>Retention:</strong> What is the monthly churn rate among SME restaurants versus enterprise clients?</li>
                        <li><strong>Moat:</strong> How defensible is the supply chain network against larger logistics players entering the B2B food space?</li>
                    </ul>
                    <button class="btn btn-primary mt-4" style="width: 100%; justify-content: center;">Proceed to Due Diligence</button>
                </div>
            </div>
        `;

        // Initialize Chart.js Radar Chart
        const ctx = document.getElementById('startupRadarChart').getContext('2d');
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Team', 'TAM (Market)', 'Technology', 'Traction', 'Timing'],
                datasets: [{
                    label: 'Kamereo Score',
                    data: [8, 9, 7, 8, 9],
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                    borderColor: 'rgba(16, 185, 129, 1)',
                    pointBackgroundColor: 'rgba(16, 185, 129, 1)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgba(16, 185, 129, 1)'
                }]
            },
            options: {
                scales: {
                    r: {
                        angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        pointLabels: { color: '#94a3b8', font: { size: 12, family: 'Inter' } },
                        ticks: { display: false, min: 0, max: 10 }
                    }
                },
                plugins: {
                    legend: { display: false }
                },
                maintainAspectRatio: false
            }
        });

        window.radarChartRendered = true;
    }

    function renderSection2Content() {
        const sec2 = document.getElementById('section2-content');
        
        sec2.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 24px; margin-top: 24px;">
                <!-- Top Overview Cards -->
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
                    <div class="glass-panel">
                        <h4 style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 8px;">TARGET REGION</h4>
                        <h2 style="font-size: 1.5rem; color: var(--text-primary); margin-bottom: 4px;">Southeast Asia</h2>
                        <p style="color: var(--accent-color); font-size: 0.85rem;"><i class="fa-solid fa-users"></i> 100M+ Smallholder Farmers</p>
                    </div>
                    <div class="glass-panel">
                        <h4 style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 8px;">INVESTMENT FOCUS</h4>
                        <h2 style="font-size: 1.5rem; color: var(--text-primary); margin-bottom: 4px;">Upstream Agri-Tech</h2>
                        <p style="color: var(--accent-color); font-size: 0.85rem;"><i class="fa-solid fa-arrow-trend-up"></i> +63% Funding Growth (2024)</p>
                    </div>
                    <div class="glass-panel">
                        <h4 style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 8px;">TARGET VALUATION</h4>
                        <h2 style="font-size: 1.5rem; color: var(--text-primary); margin-bottom: 4px;">< $10M</h2>
                        <p style="color: var(--accent-color); font-size: 0.85rem;"><i class="fa-solid fa-bullseye"></i> Pre-Series A Entry</p>
                    </div>
                </div>

                <!-- Main Content Grid -->
                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
                    <div style="display: flex; flex-direction: column; gap: 24px;">
                        
                        <!-- Thesis Section -->
                        <div class="glass-panel">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                                <h3><i class="fa-solid fa-book-open" style="color: var(--accent-color);"></i> Expara's Investment Thesis</h3>
                                <span style="background: rgba(16,185,129,0.1); color: var(--accent-color); padding: 4px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: 600;">CONFIDENTIAL</span>
                            </div>
                            <blockquote style="border-left: 4px solid var(--accent-color); padding-left: 16px; margin: 16px 0; color: var(--text-primary); font-style: italic; font-size: 1.1rem; line-height: 1.6;">
                                "We believe the largest Alpha in SEA over the next decade will not stem from downstream consumer food-tech, but from B2B Vertical SaaS and Climate Resiliency infrastructure that organizes the highly fragmented agricultural supply chain."
                            </blockquote>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px;">
                                <div style="background: rgba(0,0,0,0.2); padding: 16px; border-radius: 8px;">
                                    <h4 style="color: var(--highlight); font-size: 0.9rem; margin-bottom: 8px;">Why Now? (Urgency)</h4>
                                    <p style="color: var(--text-secondary); font-size: 0.85rem; line-height: 1.5;">El Niño transitions have caused severe supply shocks. Concurrently, EU CBAM and Singapore's Carbon Tax mandate strict Scope 3 tracking, forcing FMCGs to digitize suppliers immediately.</p>
                                </div>
                                <div style="background: rgba(0,0,0,0.2); padding: 16px; border-radius: 8px;">
                                    <h4 style="color: var(--highlight); font-size: 0.9rem; margin-bottom: 8px;">The Defensibility (Moat)</h4>
                                    <p style="color: var(--text-secondary); font-size: 0.85rem; line-height: 1.5;">B2B2F models targeting agribusinesses create massive <strong>Switching Costs</strong>. Once an exporter integrates a traceability platform into their ERP, churn drops to near zero.</p>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Charts Section -->
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
                            <div class="glass-panel">
                                <h3 style="margin-bottom: 16px; font-size: 1rem;">Capital Shift (Downstream vs Upstream)</h3>
                                <div style="height: 220px; width: 100%;">
                                    <canvas id="fundingChart"></canvas>
                                </div>
                            </div>
                            <div class="glass-panel">
                                <h3 style="margin-bottom: 16px; font-size: 1rem;">Sub-Sector Attractiveness</h3>
                                <div style="height: 220px; width: 100%;">
                                    <canvas id="subsectorRadar"></canvas>
                                </div>
                            </div>
                        </div>

                        <!-- Data Table -->
                        <div class="glass-panel">
                            <h3 style="margin-bottom: 16px;">Key Players & Competitor Landscape</h3>
                            <div style="overflow-x: auto;">
                                <table style="width: 100%; text-align: left; border-collapse: collapse; font-size: 0.85rem;">
                                    <thead>
                                        <tr style="border-bottom: 1px solid var(--border-color); color: var(--text-secondary);">
                                            <th style="padding: 12px 8px;">Company</th>
                                            <th style="padding: 12px 8px;">Sub-Sector</th>
                                            <th style="padding: 12px 8px;">Stage</th>
                                            <th style="padding: 12px 8px;">Core Moat</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                            <td style="padding: 12px 8px; color: var(--text-primary); font-weight: 600;">Koltiva</td>
                                            <td style="padding: 12px 8px;">Supply Chain Traceability</td>
                                            <td style="padding: 12px 8px;"><span style="background: rgba(251,191,36,0.1); color: var(--highlight); padding: 4px 8px; border-radius: 4px;">Series A</span></td>
                                            <td style="padding: 12px 8px; color: var(--text-secondary);">Network Effects (1M+ farmers)</td>
                                        </tr>
                                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                            <td style="padding: 12px 8px; color: var(--text-primary); font-weight: 600;">Kamereo</td>
                                            <td style="padding: 12px 8px;">B2B Sourcing Marketplace</td>
                                            <td style="padding: 12px 8px;"><span style="background: rgba(251,191,36,0.1); color: var(--highlight); padding: 4px 8px; border-radius: 4px;">Series B</span></td>
                                            <td style="padding: 12px 8px; color: var(--text-secondary);">Scale Economies (Logistics)</td>
                                        </tr>
                                        <tr>
                                            <td style="padding: 12px 8px; color: var(--text-primary); font-weight: 600;">eFishery</td>
                                            <td style="padding: 12px 8px;">Aquaculture DeepTech</td>
                                            <td style="padding: 12px 8px;"><span style="background: rgba(16,185,129,0.1); color: var(--accent-color); padding: 4px 8px; border-radius: 4px;">Unicorn</span></td>
                                            <td style="padding: 12px 8px; color: var(--text-secondary);">Hardware + Data Lock-in</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>

                    <!-- Right Sidebar -->
                    <div style="display: flex; flex-direction: column; gap: 24px;">
                        <div class="glass-panel" style="border-top: 4px solid var(--highlight);">
                            <h3 style="margin-bottom: 16px;">Core Challenges</h3>
                            <div style="display: flex; flex-direction: column; gap: 16px;">
                                <div>
                                    <h4 style="color: var(--text-primary); font-size: 0.9rem;">Willingness to Pay (WTP)</h4>
                                    <p style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 4px;">Smallholders have razor-thin margins. Startups must employ B2B2F models where enterprise off-takers pay for the software.</p>
                                </div>
                                <div>
                                    <h4 style="color: var(--text-primary); font-size: 0.9rem;">Digital Literacy</h4>
                                    <p style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 4px;">UI must be extremely simple, often relying on voice UI or WhatsApp/Zalo integrations rather than complex web apps.</p>
                                </div>
                            </div>
                        </div>

                        <div class="glass-panel" style="border-top: 4px solid var(--accent-color);">
                            <h3 style="margin-bottom: 16px;">Market Drivers</h3>
                            <ul style="color: var(--text-secondary); font-size: 0.85rem; display: flex; flex-direction: column; gap: 12px; padding-left: 20px;">
                                <li><strong>Regulatory Pressure:</strong> Scope 3 emission mandates.</li>
                                <li><strong>Supply Shocks:</strong> Climate volatility demanding IoT sensors.</li>
                                <li><strong>Embedded Finance:</strong> Alternative credit scoring using satellite crop data.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Chart 1: Bar Chart
        const ctx2 = document.getElementById('fundingChart').getContext('2d');
        new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: ['2021-2022', '2025-2026'],
                datasets: [
                    {
                        label: 'Downstream',
                        data: [75, 20],
                        backgroundColor: 'rgba(148, 163, 184, 0.6)',
                    },
                    {
                        label: 'Upstream (Climate)',
                        data: [25, 80],
                        backgroundColor: 'rgba(16, 185, 129, 0.8)',
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } },
                    x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
                },
                plugins: { legend: { labels: { color: '#f8fafc', font: { size: 10 } } } }
            }
        });

        // Chart 2: Radar Chart for Sub-Sectors
        const ctx3 = document.getElementById('subsectorRadar').getContext('2d');
        new Chart(ctx3, {
            type: 'radar',
            data: {
                labels: ['Traceability SaaS', 'Ag-Marketplaces', 'Alt-Protein', 'Farm IoT', 'Embedded Finance'],
                datasets: [{
                    label: 'Attractiveness Score',
                    data: [9, 8, 4, 7, 9],
                    backgroundColor: 'rgba(251, 191, 36, 0.2)',
                    borderColor: 'rgba(251, 191, 36, 1)',
                    pointBackgroundColor: 'rgba(251, 191, 36, 1)'
                }]
            },
            options: {
                scales: {
                    r: {
                        angleLines: { color: 'rgba(255, 255, 255, 0.05)' },
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        pointLabels: { color: '#94a3b8', font: { size: 9 } },
                        ticks: { display: false, min: 0, max: 10 }
                    }
                },
                plugins: { legend: { display: false } },
                maintainAspectRatio: false
            }
        });

        window.sec2Rendered = true;
    }
});
