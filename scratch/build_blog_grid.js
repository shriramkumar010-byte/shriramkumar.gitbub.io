const fs = require('fs');

let blogHtml = fs.readFileSync('blog.html', 'utf8').replace(/\r\n/g, '\n');

// 2. Update popular tags if not already updated
if (!blogHtml.includes('Accutech ERP')) {
    blogHtml = blogHtml.replace(
        '<a href="#" class="tag-cloud-item">PM Wani</a>',
        '<a href="#" class="tag-cloud-item">PM Wani</a>\n                            <a href="#" class="tag-cloud-item">Accutech ERP</a>\n                            <a href="#" class="tag-cloud-item">AiCerts</a>\n                            <a href="#" class="tag-cloud-item">Adventus.io</a>\n                            <a href="#" class="tag-cloud-item">TheHealerNet</a>\n                            <a href="#" class="tag-cloud-item">Colifyd</a>'
    );
}

// 3. Update categories if not already updated
if (!blogHtml.includes('Enterprise ERP')) {
    blogHtml = blogHtml.replace(
        '<a href="#" class="blog-cat-link"><span>🏛️ PM Wani / Govt Tech</span><span\n                                    class="cat-count">5</span></a>',
        '<a href="#" class="blog-cat-link"><span>🏛️ PM Wani / Govt Tech</span><span\n                                    class="cat-count">5</span></a>\n                            <a href="#" class="blog-cat-link"><span>Enterprise ERP</span><span\n                                    class="cat-count">4</span></a>\n                            <a href="#" class="blog-cat-link"><span>LMS &amp; EdTech</span><span\n                                    class="cat-count">3</span></a>\n                            <a href="#" class="blog-cat-link"><span>Healthcare Tech</span><span\n                                    class="cat-count">2</span></a>'
    );
}

// 4. Define all 15 grid cards in newest-first order
const cards = [
    // 1. AiCerts Partner Portal (Aug 2024)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-teal"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag">LMS / Full Stack</span>
                                        <span class="blog-date">Aug 2024</span>
                                    </div>
                                    <h3 class="blog-card-title">Building AiCerts Partner Portal — Scalable LMS &amp; Partner Certification Workflows</h3>
                                    <p class="blog-card-excerpt">
                                        Case study on developing the AiCerts LMS partner platform in partnership with Netcom Learning — architecting partner tier management, automated candidate certification pipelines, and RESTful APIs with high concurrent reliability.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="https://partners.aicerts.ai/" target="_blank" rel="noopener noreferrer" class="blog-read-link">Explore Platform <i class="bi bi-box-arrow-up-right ms-1"></i></a>
                                    <span class="blog-read-time">8 min</span>
                                </div>
                            </div>
                        </div>`,

    // 2. Accutech ERP (Jul 2024)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-purple"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag">Architecture / Enterprise ERP</span>
                                        <span class="blog-date">Jul 2024</span>
                                    </div>
                                    <h3 class="blog-card-title">Architecting Accutech ERP — Enterprise Modular Architecture &amp; Database Scaling</h3>
                                    <p class="blog-card-excerpt">
                                        Architectural deep-dive into engineering Accutech ERP — designing scalable multi-tenant schemas, modular service layers, role-based access control (RBAC), and high-throughput transaction processing for enterprise resource planning.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="https://accutecherp.com/" target="_blank" rel="noopener noreferrer" class="blog-read-link">Explore Platform <i class="bi bi-box-arrow-up-right ms-1"></i></a>
                                    <span class="blog-read-time">10 min</span>
                                </div>
                            </div>
                        </div>`,

    // 3. Adventus.io Global SaaS (Jun 2024)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-purple"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag">Laravel SaaS / Adventus.io</span>
                                        <span class="blog-date">Jun 2024</span>
                                    </div>
                                    <h3 class="blog-card-title">Adventus.io — Multi-Tenant SaaS Architecture with Laravel &amp; Vue.js</h3>
                                    <p class="blog-card-excerpt">
                                        A practical case study on architecting the Adventus.io global student recruitment SaaS platform — multi-country tenant isolation, tenant-aware middleware, MySQL query optimization, and Bitbucket CI/CD pipelines.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="https://adventus.io/" target="_blank" rel="noopener noreferrer" class="blog-read-link">Explore Adventus.io <i class="bi bi-box-arrow-up-right ms-1"></i></a>
                                    <span class="blog-read-time">11 min</span>
                                </div>
                            </div>
                        </div>`,

    // 4. Razorpay & Stripe in Laravel (May 2024)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-green"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag">Laravel / Payments</span>
                                        <span class="blog-date">May 2024</span>
                                    </div>
                                    <h3 class="blog-card-title">Integrating Razorpay &amp; Stripe in Laravel — Webhook-Safe Architecture</h3>
                                    <p class="blog-card-excerpt">
                                        How to implement Razorpay and Stripe payment gateways in Laravel with proper webhook signature verification, idempotent payment handling, and subscription lifecycle management for SaaS platforms.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="experience.html" class="blog-read-link">Read Case Study <i class="bi bi-arrow-right-short"></i></a>
                                    <span class="blog-read-time">8 min</span>
                                </div>
                            </div>
                        </div>`,

    // 5. TheHealerNet.in (Apr 2024)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-green"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag">Healthcare / Full Stack</span>
                                        <span class="blog-date">Apr 2024</span>
                                    </div>
                                    <h3 class="blog-card-title">Engineering TheHealerNet.in — Secure Healthcare Service Management Platform</h3>
                                    <p class="blog-card-excerpt">
                                        How we designed and deployed TheHealerNet.in using React.js and Laravel on AWS EC2 — implementing secure patient onboarding, doctor appointment booking workflows, and responsive admin panels for healthcare operations.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="https://thehealernet.in" target="_blank" rel="noopener noreferrer" class="blog-read-link">Explore Platform <i class="bi bi-box-arrow-up-right ms-1"></i></a>
                                    <span class="blog-read-time">7 min</span>
                                </div>
                            </div>
                        </div>`,

    // 6. Docker to K8s (Apr 2024)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-blue"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag tag-devops">Docker / K8s</span>
                                        <span class="blog-date">Apr 2024</span>
                                    </div>
                                    <h3 class="blog-card-title">Containerizing PHP Laravel Apps — Docker to Kubernetes Deployment</h3>
                                    <p class="blog-card-excerpt">
                                        Create minimal multi-stage Dockerfiles for Laravel PHP, deploy service replicas on Kubernetes, configure Nginx Ingress controllers, and set up horizontal pod autoscaling for production workloads.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="projects.html" class="blog-read-link">View Projects <i class="bi bi-arrow-right-short"></i></a>
                                    <span class="blog-read-time">9 min</span>
                                </div>
                            </div>
                        </div>`,

    // 7. AWS Terraform (Mar 2024)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-teal"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag tag-devops">AWS &amp; Terraform</span>
                                        <span class="blog-date">Mar 2024</span>
                                    </div>
                                    <h3 class="blog-card-title">Deploying Secure AWS VPCs with Terraform — A Complete Guide</h3>
                                    <p class="blog-card-excerpt">
                                        Scripting modular, cloud-agnostic networking blueprints in AWS using Terraform — setting up public/private subnets, internet gateways, NAT gateways, ALBs, and locking down IAM security policies.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="projects.html" class="blog-read-link">View Architecture <i class="bi bi-arrow-right-short"></i></a>
                                    <span class="blog-read-time">10 min</span>
                                </div>
                            </div>
                        </div>`,

    // 8. Laravel Passport OAuth2 (Feb 2024)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-purple"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag tag-api">API / Security</span>
                                        <span class="blog-date">Feb 2024</span>
                                    </div>
                                    <h3 class="blog-card-title">Laravel Passport OAuth2 — Secure API Authentication for Mobile Apps</h3>
                                    <p class="blog-card-excerpt">
                                        Step-by-step implementation of Laravel Passport OAuth2 for issuing and refreshing access tokens for mobile API clients — covering scopes, token revocation, and client credential grants.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="projects.html" class="blog-read-link">View API Work <i class="bi bi-arrow-right-short"></i></a>
                                    <span class="blog-read-time">7 min</span>
                                </div>
                            </div>
                        </div>`,

    // 9. Mastering Eloquent ORM (Jan 2024)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-blue"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag">Laravel</span>
                                        <span class="blog-date">Jan 2024</span>
                                    </div>
                                    <h3 class="blog-card-title">Mastering Eloquent ORM — N+1 Queries &amp; Database Optimizations</h3>
                                    <p class="blog-card-excerpt">
                                        Identify database bottlenecks in Laravel apps, resolve N+1 select issues with eager loading, apply compound indexing in MySQL, and use query caching strategies to handle high-concurrency loads.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="experience.html" class="blog-read-link">Read Case Study <i class="bi bi-arrow-right-short"></i></a>
                                    <span class="blog-read-time">8 min</span>
                                </div>
                            </div>
                        </div>`,

    // 10. PM Wani Admin Dashboard (Dec 2023)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-gold"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag tag-govt">🏛️ PM Wani</span>
                                        <span class="blog-date">Dec 2023</span>
                                    </div>
                                    <h3 class="blog-card-title">PM Wani Admin Panel — Real-Time Node Monitoring &amp; Analytics</h3>
                                    <p class="blog-card-excerpt">
                                        Inside the PM Wani admin control panel: how we built real-time Wi-Fi node health monitoring, network analytics dashboards, user account management, and data-usage reports using PHP Laravel with AJAX-driven live updates.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="https://immunitynetworks.com/pmwani.html" target="_blank" rel="noopener noreferrer" class="blog-read-link">Explore PM Wani <i class="bi bi-box-arrow-up-right ms-1"></i></a>
                                    <span class="blog-read-time">8 min</span>
                                </div>
                            </div>
                        </div>`,

    // 11. Colifyd Platform & Team App (Nov 2023)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-orange"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag">Platform &amp; Android App</span>
                                        <span class="blog-date">Nov 2023</span>
                                    </div>
                                    <h3 class="blog-card-title">Scaling Colifyd.in &amp; Engineering the Colifyd Team Android App Backend</h3>
                                    <p class="blog-card-excerpt">
                                        Hands-on journey optimizing the Colifyd.in web platform and building backend services for the Colifyd Team Android app (Google Play) using Native PHP, featuring Aadhaar KYC verification, granular RBAC, and automated AWS cron pipelines.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="https://colifyd.in" target="_blank" rel="noopener noreferrer" class="blog-read-link">Explore Platform <i class="bi bi-box-arrow-up-right ms-1"></i></a>
                                    <span class="blog-read-time">9 min</span>
                                </div>
                            </div>
                        </div>`,

    // 12. Inventory Management Admin Panel (Nov 2023)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-green"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag tag-api">Filament / Laravel</span>
                                        <span class="blog-date">Nov 2023</span>
                                    </div>
                                    <h3 class="blog-card-title">Building an Inventory Management Admin Panel with Filament PHP</h3>
                                    <p class="blog-card-excerpt">
                                        A complete walkthrough of building a role-based inventory management system using Laravel Filament — Admin, Manager, and Staff roles, stock tracking, audit logs, Filament Shield permissions, and full Docker containerization for consistent deployment.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="projects.html" class="blog-read-link">View Project <i class="bi bi-arrow-right-short"></i></a>
                                    <span class="blog-read-time">10 min</span>
                                </div>
                            </div>
                        </div>`,

    // 13. PM Wani Across India (Oct 2023)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-gold"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag tag-govt">🏛️ PM Wani</span>
                                        <span class="blog-date">Oct 2023</span>
                                    </div>
                                    <h3 class="blog-card-title">PM Wani at Scale — Wi-Fi for Rallies, Railways &amp; Airports</h3>
                                    <p class="blog-card-excerpt">
                                        Covering the deployment challenges of rolling out PM Wani hotspots at mass-scale public venues — PM Modi rallies, Indian railway stations, and airports. Discusses how the platform handles thousands of concurrent sessions, network node monitoring, and failover strategies.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="https://immunitynetworks.com/pmwani.html" target="_blank" rel="noopener noreferrer" class="blog-read-link">Explore PM Wani <i class="bi bi-box-arrow-up-right ms-1"></i></a>
                                    <span class="blog-read-time">7 min</span>
                                </div>
                            </div>
                        </div>`,

    // 14. PM Wani Mobile API (Sep 2023)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-orange"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag tag-api">API Development</span>
                                        <span class="blog-date">Sep 2023</span>
                                    </div>
                                    <h3 class="blog-card-title">Designing REST APIs for the PM Wani Mobile App</h3>
                                    <p class="blog-card-excerpt">
                                        How I architected the RESTful API layer consumed by the PM Wani mobile application — covering Laravel Passport OAuth2 token flow, endpoint versioning, rate limiting, captive portal handshake APIs, and session renewal for hotspot users.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="https://immunitynetworks.com/pmwani.html" target="_blank" rel="noopener noreferrer" class="blog-read-link">Explore PM Wani <i class="bi bi-box-arrow-up-right ms-1"></i></a>
                                    <span class="blog-read-time">8 min</span>
                                </div>
                            </div>
                        </div>`,

    // 15. PM Wani Wi-Fi Subscription (Aug 2023)
    `                        <div class="col-md-6 col-xl-4 animate-on-scroll">
                            <div class="blog-card">
                                <div class="blog-card-accent accent-gold"></div>
                                <div class="blog-card-body">
                                    <div class="blog-meta">
                                        <span class="blog-tag tag-govt">🏛️ PM Wani</span>
                                        <span class="blog-date">Aug 2023</span>
                                    </div>
                                    <h3 class="blog-card-title">PM Wani Wi-Fi Subscription — Buy, Track &amp; Manage Data Packs</h3>
                                    <p class="blog-card-excerpt">
                                        Deep dive into designing the Wi-Fi subscription module — how users buy data packs, how usage is tracked in real-time via MySQL, and how Razorpay payment gateway was integrated for seamless billing. Also covers MD5 auth tokens and session management for hotspot access control.
                                    </p>
                                </div>
                                <div class="blog-card-footer">
                                    <a href="https://immunitynetworks.com/pmwani.html" target="_blank" rel="noopener noreferrer" class="blog-read-link">Explore PM Wani <i class="bi bi-box-arrow-up-right ms-1"></i></a>
                                    <span class="blog-read-time">9 min</span>
                                </div>
                            </div>
                        </div>`
];

// Also update featured card link:
blogHtml = blogHtml.replace(
    /href="#" class="blog-read-link">Read Full Article <i[\s\S]*?<\/i><\/a>/,
    'href="https://immunitynetworks.com/pmwani.html" target="_blank" rel="noopener noreferrer" class="blog-read-link">Explore PM Wani Platform <i class="bi bi-box-arrow-up-right ms-1"></i></a>'
);

const startIdx = blogHtml.indexOf('<div class="row g-4">\n', blogHtml.indexOf('<!-- ── 3-COLUMN GRID ── -->')) + '<div class="row g-4">\n'.length;
const endIdx = blogHtml.lastIndexOf('</div>', blogHtml.indexOf('<!-- /.row articles -->'));

if (startIdx === -1 || endIdx === -1) {
    console.error('Markers not found!');
    process.exit(1);
}

blogHtml = blogHtml.substring(0, startIdx) + '\n' + cards.join('\n\n') + '\n\n                    ' + blogHtml.substring(endIdx);

fs.writeFileSync('blog.html', blogHtml, 'utf8');
console.log('blog.html successfully updated with 15 sorted cards!');
