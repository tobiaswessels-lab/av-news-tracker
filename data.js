// ── Inline SVG logos (reliable, resolution-independent) ──
// These are faithful recreations of each company's wordmark/logo

const logoSVGs = {
    waymo: `<svg viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg"><text x="2" y="22" font-family="Google Sans,Arial,sans-serif" font-size="22" font-weight="500" fill="#4285F4">W</text><text x="20" y="22" font-family="Google Sans,Arial,sans-serif" font-size="22" font-weight="500" fill="#EA4335">a</text><text x="35" y="22" font-family="Google Sans,Arial,sans-serif" font-size="22" font-weight="500" fill="#FBBC04">y</text><text x="48" y="22" font-family="Google Sans,Arial,sans-serif" font-size="22" font-weight="500" fill="#4285F4">m</text><text x="70" y="22" font-family="Google Sans,Arial,sans-serif" font-size="22" font-weight="500" fill="#34A853">o</text></svg>`,


    mobileye: `<svg viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg"><text x="4" y="22" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#00A1E0" letter-spacing="0.5">Mobileye</text></svg>`,

    aurora: `<svg viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg"><image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAaoAAAB2CAMAAACu2ickAAAAtFBMVEX///8Aau0AaO0AZe0AZOwAYuypxff0+P6VuPYAae7d6PwAXOzv9v72+/5vn/PD3PtFjPAAYOyGq/QPee9znPJ5q/Wov/adwffl7v200/kDdO/a6vwsgfAqd+4AbO2NuvbQ4ftrpPNmmfI6hPAAWuzm8f0TcO7A1/pQj/E3fO+zyviYvveJtPa10PloovPQ3fpvp/SjyPlfnPN+sPVCiPBdkvGvxffS5vxGkvK8z/iNsPVxqPSM1ETZAAAPa0lEQVR4nO2da2OquhKGISFqVFR0u2sVleoS79pae+xa6///rwPeyUwSsNXqObzfWiET8pDbTBIM40rKE25GRDPXMpXqa0pRPYxSVA+jFNXDKEX1MEpRPYxSVA8h20hRPYbyQyNF9Rha/2ukqB5B9qyQonoMDU0nRfUQajmEpageQYMRNVNUjyC7apkpqodQzuIpqoeQ1yFmiuoR1KpRM0X1EBptSaWo7l9dx0xRPYTmJk9RPYQ2bWKmqB5BWZeaKaqHUP1IKkV138pRnqJ6CG0KZ2BSVHesvEvMFNUjKNtjZorqITSLkEpR3a/eBCopqntVfkzMFNVDqEbNFNUjKFtnZorqIZQRkaSo7lRlB5BKUd2lGn2xo0pR3aeEue9e1n+MFNW9qY7UKZOtskaK6s70TGFHZZJmSCpFdVfymgQj5W1/TFHdkWxsSMHZ0+7XFNX9yH5xkI6KLvY/p6juRxmso7JGg/3PKaq70bCDdVRt7/B7iupeNKghpLjzfLwgRXUnKvYciwYiESDW7HRFiupOtCxVq6V/eh/9sc8YJYchRfZ0RYrqrmQXG63lcrqo/XIo4cQ8I5WiulMVn0t9fz/33StFdbcqDpeRv+8LVWPjlcvqSwabcqBNy/5ey/ZgEySsTnRn2msVLzGQjSdbngU5Khsko8qJ/GqYG+z2Yrm7WI/bTd9vSk0Un+uj7SXBRe3x+nXe0PCKZzpb7q5C001/PEB+35kezs5Nr97ySV+VAteKNGu1yqqa+e01sBTkqP6h0YRoTZERe2UJV1f2717ZETJ0NlPYq/X7j8ucYNgTDFSDrhQ34E0rTjCcDS/ZPhYhlmPVckPFC1QUi4c+iZc0hn8qtHAw3cZReZOKuc3e0TR1HLc6T1S7YqAKUybUcni7X5q2QAoKVELhEyWq0sWo3kpjwk6zP46ieu41GXRlcmJ1Rk/S91uL6rnkBqaPBYCj8npNC/H4EGZWnhLAKoAUpAqQUVZo/vWiyatqlZA3NSrx6iMqMap5jirrlRyHRmbpCKri3C1g7rHt5cELPkXbixCVcDE5Q2V7MxYOiM9/hqiyw1qBIl6EXYk6Tj2vKJSIEqDa54bxSu48Qz+KatLzLREBROWNiKSw9ncwd45mSoWqXOow0TRE5fU0puk4E7PTSowqTJ36f09Z+kFU5QpB6oqIKlvqyGrUyZi5wt5uOSrvk2NtmoCqmIthmla8a6EKk2ed+uanUeX/Omg5CKi8CrLWCt7E2sP4qAZVEzUtoGqtQb3DRJuxpjeXoQqrVvu9+KOopm3Q9O2zFkH11sSWhSAi/gxkSoJq4koQRFEN3bim+esVUQXpO825+kDUa6LyPh1ZHxBB1ZVeBu8rLMRxO4qqsSrI0oygmicwzT5lE7LvQBVkrLMY/BCquaKunKPqmnFaoGPO6zFQzRV15RzVBIvzyU2PtIOLr6AKW8HhD6Bib1XZ8HebqxOqbpxu6uxOtooWGEQ1narqyhmqCUtCKnioiq5efQlVWLFyefHFvToq0lcOq06onuAye41YPcIKoDLbXJXkCdVQPUZHZPU09eqLqExC1h3hX1dHZapL4YjKS9QE7e4lEXcERKVmf0TltRObNq3366JCyu36qNQ6oBr4yYvL5I6nRKXWAVV2HHPsFzFN8Xn496ECuhNU9uKC4gpyXznzm12KaoYtx9Pf7Ur8W//rqKaSaZdOrPplVPNE486TrMr/DaowCEAtx9reJuuoOKGMhetEZL+b3gWo9qb9EFV2LanPJ9MSlI4qKvrLiiFKkwylfgoVscz2eL1473bDu97xuyhtuqvgku6i38YciOElp3c7LqrAtD9eB+lOw0l0F2/+iBWYnoWm123MgRhe0leM2F+rMVT6cJsO0zoeD4/6E6g4Y5U/k81xvJtHh2DE6T15h0samQ8Te/05OXoDY6HilK6r81OoPottxjAJW+cOblNjMHmx0JoHQ5fJZNvFQWPZ/QxqVyzv4+1RBW91fRkJo82wHRFWbR5xHWWHqDOPlg7FHgNVYHpVjpieYhCon4lcZC9H2DSeuMpFDbE1eEOiQ0iubo2Ks35XeMIB8mYTWoeTzAzSpXFyWOijRcWZOxParAHSU3G2gC3bm48wLWjW8MSW7c0crV//xqi4ZebAIHcOuwtiTjG78zYsMHaYjOpQUV4HpoewX+fsD2a6jMy+6EhRRqfCaqASrirWsZchYu2mqIi5QrriPqgr3AKLZ3ZCHAvcOTysEhWhHxuY3sICyRH0JQnrPihK7sPVK7CsZk1E/gu4sPyhdoLeFFXQByCJbXyQQ7nbZg574EOcWYmKdHKI186GlcoRHfanooTtNIkRZpx3CFyrRF0kjm0/qRzbN0VF20sssSfo7fpH7gzNgXfb2of6VKioj4SNg9yCW+havixpCjNa0kZDWphzn1Okhhua+OYNUbEePg95ERshZbsyAM0lWe+GKQpUdI17gerQNIp0r5FYkGSs9C4Zu28cAXEqaWSNjSK0dztUrI8PbQdrseyZ0ms9FQchh51+clS0JlkU9iEWDO2pTJdF05xoVptlX7HyAFHRs9LAtnLv77oVKtqTTELyHaG/4Kb6+cWujfOdk1uKirgSt0LLFd8SB2+YDo/dE8vRmSizakxRUhV5I4uf5LO77UaoaE3mhVmKryrVhO3AoWzbI4nkqMhYVv7lpkCdSFfQ7/QEaqG8foTC9/s2la8iNsvc2boNKuJ70scX79BtTlmK5WXtJkISVNySdj9zsUJb6pI3PMD2U3V5CxslcFPVHRrySOdtUHFTXvzCEbuanj1QQ2y26G6RhQSVBZehHfQfsGZHY7oojmmIq7ocddo7XbWN4OUFk73dY94ElaXorcWgIhlr5pWDiojqc9sN4qjoSN4x/AveEt2adHEcwlWlhMYsSQwPxwotxJug4kSVLzEpVWwBN76Wo+LyljeYowmZJbKR4lEgWM3l16IxS6oOHu/Uwg5KuA0qKm+DDOMToNLtjamKd7jbO1BUyoE/QKWr0HAihm8PC7XBFgCR6H5fmZBDUm+DiqxV9eQbalVfioo0VdyviQrz2Z/OutIoW0FuvgkqZf4AKl0TkRVnN6QibQCtnColERVXD6ONBKhseKUJVi7KNUS6uRug4r6yRROfievaCODeoJ+yEaCmmoARoKUxHR/VDIsV0hiL3fdCeqsjqhdxbGMpEkqESu0nAhN6TjQegLzorrBeZahoSZnSHDgrdO1TXFQb9PhMJ8aQYi/EzXFEBTJRUESjk6DilrpVAXVdMRHaagK8FbtWDkGlCdMOReh0pTYdF9UGm8XyjmbWdq6W+PGJM1RTMROqHjDRQmhFWCEU8AHuB3RSAccd3VVDiErnJ9qAZsbRjD7jobI/0MCHst8UkwDuxhOqOfDvKN6wJKiYJocN8P6ofaAD0cLBvQFR6SoJcD6YTONKiIcKnfvGi+4fBdyNJ1QbWWwBUwJU2mpfBO8PGauufxVL6+A4h6iYptczoGnN8DMWqgk6K9LNQQRtgKWTbxR0hArfZZJNO9q5CozrypY3hBqK7aVJP3a/AFR6PxFwFZtUPQaKgwp1txKdZxMI8D6hAhE+3pE+aRJUa12enkHhk6Y0bFSEzupDowW3wvW1MdpfYmKceKobYqDKgm8chXLUG0cQiV6cM1QgempS6ZLEBKjUcdVQRfgWUpmTwUY8mc6+ZQGodIEvA3k/g9df8oLaYWHoUdmggQ7FNNEVRH/FdE6oPLjFj4Kt0Yf8xEelCwEZ2Aov0/rAW3bkwwzHOARAZVXRNM71hCxB7OMt9iys6XpUU7SjGiXrqEJNQMj1iKqILNjYhxfOVQxPGkqyF1jv9WpgXhQXmRIN1sjM8jh2gLUKXXsZUR4JudImZrr3KySoReVha/lIJ/7c9ygw3zwLucK1U0E5rIXesPURRt6T7LB/02bKxlb1UH8qNoIZbHvhqUOCqGJMZLDvpxBTXC9tDNfMiYMKrtYwT4s/kimvQNVCv1Dhv5y9Edn3MXOT1Sp4yBwUGtkhZPx23teUP9BtxaeqozwOS6YytrObW+70rDmxy70OMeOgKvaQjoqTJHPfo/Jizs4XMqC7nLjljDLLTau18SYLzsh2FvPNqGywyGuXqGO+Tnamf9d9/DQz4h8rwEWojBUaHScOWW1N573fudr2zKE4qNASZPrRDSblgagNyVZLysyx69b8bY7JFWqVMQSD5p24xTo11x03mSVZxlM44bgM1Uby0Jw6/s70/kyLGKjeUHe6xk8mk/rs2hy+/mJ7uuBhn+U1ahX066OmEe1DVVtdhgrd3IWZ1qPysDg78dHV33qpUYG1QFjhXAUV4kiOo4jX6kJUivWs0QfRobLRT0cw/bAKl+ZE6Gf92TlXaQDD0NEl+9yd83jJhaiCLMcyrUNlv2AdFYGbc2JKd3i3/viI69QqZM1sDB28fztdigqftQLpUOFLV5TLSpTSoRqsZd3V8fmvU6uCGXhiVrQdcRVejMpGPyMqSoNqiM59tTtF5NIeiY+u3Y1Yv1KtMhoV3VsiSCB1OSrDiMNKjQrtbDm7ZO67l/7rBZ5mS+q1alU4qEnEioqHon4B1SBGlVaiQue+mvVSGsX40AS2P/n8+a9Vq4I3M0m9omNPuP0LqIziSju2UKJ6xcrMWl02o9opzjdBNmjA5fj8V6tVQb36iDcYC/PteuLdX0G1/R6D2qIK1TOWb6JeVKdTrM+3eK4i21esVeGJAMqNyydzrAf76y+hMuyp5qRNBSrl930vVcwv7fyVH7h4VVT4yRRAFDkP+quogqrRV1YsOaoiDFCCcyWTK+5Hkd6aslNfr9kAhtosCuppDieFPrq876uojEFddTSVHNUCG5NYF89994r9/Sr7vY33G1euVWESa8kpZbsMk7VkBPxlVNtAi9S0FNUT+n1f1X7fWBJRcfluzk214yDvN46KfiMqIzsZMfSkPE6oU8nIykBEdVETNO9xhpsuSFANze2nSKNiYHyaWHkxWabYeNt4aneipwuGxxn2tw2gIyRzWEJbLggGfiVHFcDKr9omMG1xfzWXx36Kv8RnU6xRk8rO18fCU5uBadLcPmFdeG5KjUwOk3eBaeFxEqZZzvVc02FbwBZzqNvLbfuJuZhMZh+MaIg/zGIcQ4TJfv7Tq/Ez07XRnzdlo5KdibYvDD9sn9o/mXaao+rbzpc3BOV3oYlryG7kl9PZy8vL6/t0mW98zwl4sU0Pp7PFy8vi/WmYb3y18U9oepmZ/Q1Mz7q/83mF6f8C8wBRDnzxpaoAAAAASUVORK5CYII=" x="0" y="0" width="120" height="30" preserveAspectRatio="xMinYMid meet"/></svg>`,

    torc: `<svg viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg"><image href="https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/product-categories/games/approved/images/torc-logo-red.c4a1837769efb68c2b55bde373d65617f291a271.png" x="0" y="2" width="120" height="26" preserveAspectRatio="xMinYMid meet"/></svg>`,

    helm: `<svg viewBox="0 0 90 30" xmlns="http://www.w3.org/2000/svg"><text x="4" y="22" font-family="Helvetica Neue,Arial,sans-serif" font-size="20" font-weight="700" fill="#FFFFFF">Helm</text><text x="53" y="22" font-family="Helvetica Neue,Arial,sans-serif" font-size="20" font-weight="300" fill="#FFFFFF">.AI</text></svg>`,

    wayve: `<svg viewBox="0 0 90 30" xmlns="http://www.w3.org/2000/svg"><text x="4" y="23" font-family="Helvetica Neue,Arial,sans-serif" font-size="22" font-weight="700" fill="#FF4081" letter-spacing="0.5">wayve</text></svg>`,

    kodiak: `<svg viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg"><text x="4" y="22" font-family="Helvetica Neue,Arial,sans-serif" font-size="18" font-weight="800" fill="#E85D04" letter-spacing="0.5">KODIAK</text></svg>`,


    nuro: `<svg viewBox="0 0 80 30" xmlns="http://www.w3.org/2000/svg"><text x="4" y="23" font-family="Helvetica Neue,Arial,sans-serif" font-size="23" font-weight="700" fill="#00C853" letter-spacing="1">nuro</text></svg>`
};

// ── Company Data with VERIFIED news articles ──
const companies = [
    {
        id: "torc",
        name: "TORC",
        color: "#E31937",
        news: [
            {
                date: "2026-05-28",
                title: "Torc Robotics and Mila team up on physical AI for autonomous trucks",
                body: "Torc Robotics and Mila advance physical AI for autonomous trucks. Torc is now Mila's only autonomous trucking company with dedicated research space in Montreal.",
                category: "tech",
                tags: ["Torc","Robotics","Mila"],
                url: "https://www.freightwaves.com/news/torc-robotics-mila-partnership-physical-ai-autonomous-trucks"
            },
            {
                date: "2026-03-04",
                title: "Torc Robotics takes autonomous trucks into Michigan’s snow and ice",
                body: "Torc Robotics is taking autonomous trucks into Michigan’s snow and ice for the first time. The Daimler Truck subsidiary expands public-road testing with its latest Freightliner Cascadia AV 3.0 chassis near Ann Arbor, moving beyond Sun Belt corridors on the path to 2027 commercialization.",
                category: "launch",
                tags: ["Torc","Robotics","takes"],
                url: "https://www.freightwaves.com/news/torc-robotics-michigan-snow-ice-autonomous-trucks"
            },
            {
                date: "2026-03-17",
                title: "TORC and Daimler Expand Autonomous Truck Testing to Michigan",
                body: "Torc Robotics and Daimler Truck expanded autonomous truck testing operations to public roads in Michigan using the latest-generation autonomous chassis based on the Freightliner Cascadia, marking significant growth beyond their Texas test corridors.",
                category: "expansion",
                tags: ["Michigan", "Public Roads", "Cascadia"],
                url: "https://roboticsandautomationnews.com/2026/03/17/torc-robotics-and-daimler-truck-expand-autonomous-truck-testing-to-michigan-public-roads/99823/"
            },
            {
                date: "2026-03-04",
                title: "Daimler Truck and TORC Select Innoviz as LiDAR Partner",
                body: "Daimler Truck and Torc Robotics selected Innoviz Technologies as their short-range LiDAR supplier for series production of SAE Level 4 autonomous Class 8 semi-trucks, a key step toward the planned 2027 commercial launch.",
                category: "partnership",
                tags: ["Innoviz", "LiDAR", "Series Production"],
                url: "https://www.prnewswire.com/news-releases/daimler-truck-and-torc-robotics-select-innoviz-technologies-as-lidar-partner-for-series-production-of-level-4-autonomous-trucks-302630271.html"
            },
            {
                date: "2026-01-22",
                title: "TORC Enters Productization Phase with Embedded Hardware for Trucking",
                body: "Torc announced its AV 3.0 platform entering the productization phase, featuring first-to-production embedded hardware designed to scale Physical AI for autonomous trucking. The system is purpose-built for commercial deployment on Freightliner Cascadia trucks.",
                category: "tech",
                tags: ["AV 3.0", "Embedded", "Productization"],
                url: "https://torc.ai/av-3-0-scaling-physical-ai-autonomous-trucking-embedded-hardware/"
            },
            {
                date: "2025-10-15",
                title: "Daimler Delivers 5th-Gen Autonomous Freightliner Cascadia to TORC",
                body: "Daimler Truck North America delivered its latest autonomous-ready Fifth Generation Freightliner Cascadia trucks to Torc's testing fleet. The vehicles feature redundant braking and steering systems designed for Level 4 operations.",
                category: "tech",
                tags: ["5th-Gen Cascadia", "Redundancy", "Delivery"],
                url: "https://northamerica.daimlertruck.com/news-stories/2025/autonomous-driving-daimler-truck-delivers-latest-iteration-of-autonomous-ready-truck-platform-to-torc"
            },
            {
                date: "2025-06-18",
                title: "TORC Achieves Driver-Out Validation Milestone",
                body: "Daimler Truck subsidiary Torc Robotics achieved a critical driver-out validation milestone, demonstrating that its autonomous system can safely handle highway scenarios without a human driver. This milestone validates readiness for removing safety drivers from test vehicles.",
                category: "safety",
                tags: ["Driver-Out", "Validation", "Safety"],
                url: "https://www.daimlertruck.com/en/newsroom/pressrelease/autonomous-driving-daimler-truck-subsidiary-torc-robotics-achieves-driver-out-validation-milestone-52897342"
            }
        ]
    },
    {
        id: "aurora",
        name: "Aurora",
        color: "#6C3FBF",
        news: [
            {
                date: "2026-03-05",
                title: "Aurora Touts 250K Incident-Free Driverless Miles, Targets 200+ Trucks",
                body: "Aurora Innovation announced it has logged over 250,000 incident-free autonomous miles since launching driverless operations. The company targets over 200 autonomous trucks operating across the Sun Belt by end of 2026, with revenue expected to grow 400% year-over-year.",
                category: "launch",
                tags: ["250K Miles", "200+ Trucks", "Safety"],
                url: "https://nationaltoday.com/us/tx/dallas/news/2026/03/05/aurora-innovation-touts-250k-incident-free-driverless-miles-targets-200-trucks-in-2026/"
            },
            {
                date: "2026-02-20",
                title: "Detmar Selects Aurora for Expanded Autonomous Truck Fleet",
                body: "Detmar Logistics selected Aurora to deploy an expanded fleet of 30 autonomous trucks for a major energy producer. Each unit will haul sand for over 20 hours a day on Texas routes, representing one of the largest single-customer AV deployments.",
                category: "partnership",
                tags: ["Detmar", "Energy", "30 Trucks"],
                url: "https://ir.aurora.tech/news-events/press-releases/detail/129/detmar-selects-aurora-to-deploy-expanded-fleet-of-autonomous-trucks-for-major-energy-producer"
            },
            {
                date: "2026-01-15",
                title: "Aurora Expands Driverless Trucking from Fort Worth to El Paso",
                body: "Aurora expanded its autonomous driving network with a new 600-mile corridor between Fort Worth and El Paso, its second autonomous freight lane and the fastest expansion to a new market in the U.S. autonomous trucking industry.",
                category: "expansion",
                tags: ["Fort Worth–El Paso", "600 Miles", "2nd Lane"],
                url: "https://ir.aurora.tech/news-events/press-releases/detail/128/aurora-expands-driverless-trucking-service-from-fort-worth-to-el-paso"
            },
            {
                date: "2025-12-10",
                title: "Aurora Heads Into 2026 with Plans for Next-Gen Hardware",
                body: "Aurora outlined plans for its second-generation commercial hardware kit arriving mid-2026, which will reduce costs by over 50% while doubling FirstLight lidar range to 1,000 meters. The company also expects to introduce hundreds of driverless trucks.",
                category: "tech",
                tags: ["Gen-2 Hardware", "Lidar 1km", "Cost Cut"],
                url: "https://www.truckinginfo.com/10249848/aurora-heads-into-2026-with-big-plans-on-tap"
            },
            {
                date: "2025-04-22",
                title: "Aurora Begins Commercial Driverless Trucking in Texas",
                body: "Aurora launched commercial driverless trucking operations on the Dallas-to-Houston corridor in Texas, ushering in what the company called 'a new era of freight.' The Aurora Driver-powered Freightliner trucks haul commercial loads without a human behind the wheel.",
                category: "launch",
                tags: ["Commercial Launch", "Dallas–Houston", "Driverless"],
                url: "https://ir.aurora.tech/news-events/press-releases/detail/119/aurora-begins-commercial-driverless-trucking-in-texas-ushering-in-a-new-era-of-freight"
            }
        ]
    },
    {
        id: "helm",
        name: "Helm.AI",
        color: "#1DE9B6",
        news: [
            {
                date: "2025-11-19",
                title: "Helm.ai Named to Deloitte Technology Fast 500 for Rapid Growth",
                body: "Helm.ai was recognized on the 2025 Deloitte Technology Fast 500, the annual ranking of the fastest-growing North American technology companies. The award reflects Helm.ai's exceptional revenue growth driven by expanding OEM partnerships and its Deep Teaching AI platform.",
                category: "awards",
                tags: ["Deloitte Fast 500", "Growth", "Recognition"],
                url: "https://www.deloitte.com/us/en/Industries/tmt/articles/fast500-winners.html"
            },
            {
                date: "2025-09-10",
                title: "Helm.ai Wins Two Awards at Tech.AD Detroit — A Conference First",
                body: "Helm.ai became the first company to take home two awards at the Tech.AD Detroit conference, winning 'Most Innovative Use of AI & ML in Autonomous Vehicles' and the 'Overall Community Choice Award,' recognizing its leadership in AI-driven autonomous driving software.",
                category: "awards",
                tags: ["Tech.AD", "Double Win", "Innovation"],
                url: "https://helm.ai/post/techad-awards"
            },
            {
                date: "2025-06-15",
                title: "Helm.ai Wins AI Development Solution of the Year 2025",
                body: "Helm.ai received the AI Development Solution of the Year award in the Machine Learning, Small Company category, along with the 2025 Artificial Intelligence Excellence Award, recognizing the impact of its Deep Teaching methodology on the autonomous driving industry.",
                category: "awards",
                tags: ["AI Solution of Year", "ML Award", "Excellence"],
                url: "https://helm.ai/about"
            },
            {
                date: "2026-03-15",
                title: "Helm.ai's Vision-Only AI Poised to Dominate Autonomous Driving",
                body: "Industry analysts highlighted Helm.ai's vision-only approach as a potential paradigm shift in autonomous driving, noting the company's ability to achieve robust perception without expensive lidar sensors, making scalable ADAS accessible to mass-market vehicles.",
                category: "tech",
                tags: ["Vision-Only", "Scalable", "Analysis"],
                url: "https://www.ainvest.com/news/helm-ai-vision-revolution-lens-autonomous-driving-dominance-2506/"
            },
            {
                date: "2025-12-11",
                title: "Helm.ai Breaks the 'Data Wall' with Zero-Shot Autonomous Steering",
                body: "Helm.ai demonstrated vision-only zero-shot autonomous steering using just 1,000 hours of driving data — a fraction of what competitors require. The breakthrough validates the company's Deep Teaching methodology for training driving models without manual labeling.",
                category: "tech",
                tags: ["Zero-Shot", "1000 Hours", "Deep Teaching"],
                url: "https://www.businesswire.com/news/home/20251211921182/en/Helm.ai-Breaks-the-Data-Wall-Achieves-Vision-Only-Zero-Shot-Autonomous-Steering-with-Just-1000-Hours-of-Driving-Data"
            },
            {
                date: "2025-10-15",
                title: "Honda Makes Additional Investment in Helm.ai",
                body: "Honda Motor Co. announced an additional investment in Helm.ai to further enhance development of next-generation end-to-end autonomous driving and ADAS. The investment supports integration of Helm's Deep Teaching technology into Honda's upcoming Zero Series models.",
                category: "funding",
                tags: ["Honda", "Investment", "Zero Series"],
                url: "https://global.honda/en/newsroom/news/2025/c251015aeng.html"
            },
            {
                date: "2025-08-20",
                title: "Helm.ai and Honda Agree to Multi-Year ADAS Joint Development",
                body: "Helm.ai and Honda Motor Co. signed a multi-year joint development agreement for mass production consumer vehicles. The partnership will integrate Helm's AI software into Honda's upcoming models, targeting Level 3 'eyes-off' autonomy by 2026.",
                category: "partnership",
                tags: ["Honda", "Multi-Year", "L3 Autonomy"],
                url: "https://helm.ai/post/helm-ai-and-honda-motor-co-agree-to-multi-year-adas-joint-development-for-mass-production-consumer-vehicles"
            },
            {
                date: "2025-02-10",
                title: "Helm.ai Expands AI Automated Driving Technology to Mining",
                body: "Helm.ai announced it is transitioning its AI-based autonomous driving technology to the mining sector, adapting its Deep Teaching software for autonomous haul trucks and heavy equipment in mining operations.",
                category: "expansion",
                tags: ["Mining", "Heavy Equipment", "Diversification"],
                url: "https://www.sae.org/news/2025/02/helm.ai-in-mining"
            }
        ]
    },
    {
        id: "waymo",
        name: "Waymo",
        color: "#4285F4",
        news: [
            {
                date: "2027-01-01",
                title: "Khan is holding up London’s robotaxi revolution",
                body: "Waymo’s driverless cars operate in 15 US cities, yet in London vehicle tests remain stuck after a year",
                category: "tech",
                tags: ["Khan","holding","Londons"],
                url: "https://www.telegraph.co.uk/business/2027/01/01/lord-khan-is-holding-up-londons-driverless-car-revolution/"
            },
            {
                date: "2026-12-29",
                title: "Waymo snares 1st of 2 state approvals to operate in Allegheny County",
                body: "The Pennsylvania Department of Transportation this week gave autonomous rideshare company Waymo the green light to operate in Allegheny County. The agency’s OK, which it said came “after months of detailed review and discussion with Waymo,” marks the first approval for driverless operations in the commonwealth. Waymo already has been",
                category: "regulation",
                tags: ["Waymo","snares","state"],
                url: "https://triblive.com/business/waymo-snares-1st-of-2-state-approvals-to-operate-in-allegheny-county/"
            },
            {
                date: "2026-12-29",
                title: "Regional: Waymo Pauses Service Amid Storms",
                body: "Waymo autonomous vehicle company temporarily paused its ride-hailing service across the Bay Area Tuesday morning as stormy weather hits the region.",
                category: "tech",
                tags: ["Regional","Waymo","Pauses"],
                url: "https://www.sfgate.com/news/bayarea/article/regional-waymo-pauses-service-amid-storms-22601649.php"
            },
            {
                date: "2026-12-28",
                title: "PennDOT gives green light to fully self-driving cars in select municipalities",
                body: "PennDOT Secretary Mike Carroll announced Monday that autonomous vehicle maker Waymo has met the minimum standards for certification under state law.",
                category: "partnership",
                tags: ["PennDOT","gives","green"],
                url: "https://www.pennlive.com/news/2026/12/penndot-gives-green-light-to-fully-self-driving-cars-in-select-municipalities.html"
            },
            {
                date: "2026-12-28",
                title: "Waymo wins PennDot clearance to operate fully autonomous vehicles in Philadelphia",
                body: "PennDot certification means the company has proved that its cars, including the AI-based guidance technology, are safe to travel on public roads in the state.",
                category: "regulation",
                tags: ["Waymo","wins","PennDot"],
                url: "https://www.inquirer.com/transportation/waymo-robotaxis-philadelphia-penndot-approval-20261228.html"
            },
            {
                date: "2026-12-28",
                title: "Nearly 30 driverless Waymo cars line up outside Miami woman's home at 2 am; Google apologises, clarifies: People were depending on Waymo to…",
                body: "Google-owned Waymo has apologized after a group of its autonomous cars suddenly appeared on a Miami-Dade County street.",
                category: "tech",
                tags: ["Nearly","driverless","Waymo"],
                url: "https://timesofindia.indiatimes.com/technology/tech-news/nearly-30-driverless-waymo-cars-line-up-outside-miami-womans-home-at-2-am-google-apologises-clarifies-people-were-depending-on-waymo-to/articleshow/137111839.cms"
            },
            {
                date: "2026-12-27",
                title: "Waymo expansion sparks fears from Uber and taxi drivers over jobs",
                body: "Waymo's robotaxi expansion across 15 cities has Uber drivers like Emily Williams fearing for their livelihoods, as rideshare and taxi drivers worry about a driverless future.",
                category: "tech",
                tags: ["Waymo","expansion","sparks"],
                url: "https://www.foxnews.com/politics/existential-threat-huge-bonus-high-stakes-battle-intensifies-controls-future-transit"
            },
            {
                date: "2026-12-26",
                title: "Waymo wants to come to Illinois, but a bill stalled. What's next?",
                body: "Commercial robotaxi service is available in more than a dozen U.S. metropolitan areas, but Illinois is still grappling with what it would look like to allow self-driving cars on its roads.",
                category: "launch",
                tags: ["Waymo","wants","come"],
                url: "https://www.chicagotribune.com/2026/12/26/waymo-bill-illinois/"
            },
            {
                date: "2026-12-25",
                title: "Bay Area thieves using Waymo robotaxis to flee brazen crimes",
                body: "For the second time this year, San Francisco police are investigating a robbery in which a self-driving Waymo robotaxi was used as the getaway vehicle.",
                category: "funding",
                tags: ["Area","thieves","using"],
                url: "https://nypost.com/2026/12/25/us-news/bay-area-thieves-using-waymo-robotaxis-to-flee-brazen-crimes/"
            },
            {
                date: "2026-12-25",
                title: "Waymo was upstaged by Tesla's Cybercab in 2026",
                body: "Waymo continued to make inroads as the robotaxi market leader in the US, but its progress was overshadowed by a shiny golden car: Tesla Cybercab.",
                category: "tech",
                tags: ["Waymo","upstaged","Teslas"],
                url: "https://www.businessinsider.com/waymo-vs-tesla-cybercab-robotaxi-issues-2027-expansion-plans-2026-12"
            },
            {
                date: "2026-12-23",
                title: "California Weighs $2.5M Waymo Fine Over Transporting Minors",
                body: "State regulators say Waymo has run afoul of rules prohibiting robotaxi trips for unaccompanied riders under 18.",
                category: "regulation",
                tags: ["California","Weighs","Waymo"],
                url: "https://www.cnet.com/roadshow/automobiles/california-proposed-waymo-fine-transporting-minors-in-robotaxi/"
            },
            {
                date: "2026-12-23",
                title: "California proposes $2.5 million penalty on Waymo over transporting minors",
                body: "SAN FRANCISCO, Dec 22 (Reuters) - ⁠A unit of California's Public Utilities Commission proposed on Tuesday a $2.5 million penalty on ⁠Alphabet's robotaxi unit Waymo, accusing it of violating rules on transporting minors in ‌its autonomous vehicles.",
                category: "tech",
                tags: ["California","proposes","million"],
                url: "https://www.thestar.com.my/tech/tech-news/2026/12/23/california-proposes-25-million-penalty-on-waymo-over-transporting-minors"
            },
            {
                date: "2026-12-23",
                title: "California proposes $2.5 million penalty on Waymo over transporting minors",
                body: "A unit of California's Public Utilities Commission proposed on Tuesday a $2.5 million penalty on Alphabet's robotaxi unit Waymo, accusing it of violating rules on transporting minors in its autonomous vehicles.",
                category: "tech",
                tags: ["California","proposes","million"],
                url: "https://economictimes.indiatimes.com/tech/technology/california-proposes-2-5-million-penalty-on-waymo-over-transporting-minors/articleshow/136968767.cms"
            },
            {
                date: "2026-12-22",
                title: "Waymo says it tripled its footprint in 2026.",
                body: "In a year-end recap published today, the Alphabet-owned company revealed its robotaxi fleet has topped 7,000 vehicles, now serving riders across 15 US cities — up from just five at the start of the year — with international expansion underway. Weekly volume has surged to roughly 925,000 rides, fueled by newer, roomier vehicles. Unmentioned is all the pushback from big holdouts like New York, Chicago, and DC.\n[Link: From 5 cities to 15: How Waymo scaled in 2026 | https://waymo.com/blog/2026/12/20",
                category: "launch",
                tags: ["Waymo","says","tripled"],
                url: "https://www.theverge.com/transportation/1061127/waymo-says-it-tripled-its-footprint-in-2026"
            },
            {
                date: "2026-12-16",
                title: "Uber snaps record 9-day slide as robotaxi pressure drags on the stock",
                body: "A string of analysts have downgraded Uber in recent days, citing pressure from robotaxi players Waymo and Tesla.",
                category: "tech",
                tags: ["Uber","snaps","record"],
                url: "https://www.cnbc.com/2026/12/16/uber-stock-robotaxi-pressures.html"
            },
            {
                date: "2026-12-16",
                title: "Waymo says its robotaxis are much safer than L.A. drivers",
                body: "The robotaxi company Waymo's latest safety data draw from 339 million autonomous miles driven in 11 cities, including 82 million miles in Los Angeles.",
                category: "safety",
                tags: ["Waymo","says","robotaxis"],
                url: "https://www.latimes.com/business/story/2026-12-16/waymo-says-its-robotaxis-are-much-safer-than-la-drivers"
            },
            {
                date: "2026-12-16",
                title: "With AI set to transform taxi services, drivers keep faith in human connection",
                body: "Nihon Kotsu and Waymo have said they aim to launch Japan’s first fully autonomous commercial taxi service in Tokyo in 2027.",
                category: "launch",
                tags: ["transform","taxi","services"],
                url: "https://www.japantimes.co.jp/business/2026/12/16/economy/taxi-ai-human-interaction/"
            },
            {
                date: "2026-12-12",
                title: "With Waymo mapping its path, Mass. faces a policy-making challenge",
                body: "AI-enabled innovations such as autonomous vehicles bring both promise and risk. Massachusetts should evaluate them carefully to maximize public benefit while minimizing harm.",
                category: "tech",
                tags: ["Waymo","mapping","path"],
                url: "https://www.bostonglobe.com/2026/12/12/opinion/letters-waymo-autonomous-driving-mass-policy/"
            },
            {
                date: "2026-12-11",
                title: "Before your teen rides alone in a robotaxi, read the fine print",
                body: "Waymo said this week that teenagers can now hail its driverless cars on their own in six more cities.",
                category: "tech",
                tags: ["Before","your","teen"],
                url: "https://www.deseret.com/opinion/2026/12/11/opinion-before-your-13-year-old-rides-alone-in-a-robotaxi-read-the-fine-print/"
            },
            {
                date: "2026-12-11",
                title: "Wells Fargo flags Tesla robotaxi threat, downgrades Uber and Lyft",
                body: "Wells Fargo downgrades Uber and Lyft, seeing Waymo and Tesla reach 13% of US rideshare volume by 2028, up from 2% in 2026.",
                category: "tech",
                tags: ["Wells","Fargo","flags"],
                url: "https://seekingalpha.com/news/4681579-wells-fargo-flags-tesla-robotaxi-threat-downgrades-uber-and-lyft"
            },
            {
                date: "2026-12-09",
                title: "Waymo autonomous ride service expands farther into North Dallas",
                body: "Waymo has expanded its autonomous ride service farther into North Dallas. That's in addition to Downtown Dallas, Bishop Arts, and other neighborhoods.",
                category: "expansion",
                tags: ["Waymo","autonomous","ride"],
                url: "https://www.fox4news.com/news/waymo-autonomous-ride-service-expands-farther-north-dallas"
            },
            {
                date: "2026-12-07",
                title: "Toyota, Waymo to test driverless bZ4X fleet in Japan in 2027",
                body: "TOYOTA Motor Corp. and Waymo are moving forward with their plans to bring fully autonomous vehicles to more markets, starting with the testing of a driverless Toyota bZ4X fleet in Japan in 2027.",
                category: "launch",
                tags: ["Toyota","Waymo","test"],
                url: "https://www.manilatimes.net/2026/12/08/fast-times/toyota-waymo-to-test-driverless-bz4x-fleet-in-japan-in-2027/2484732"
            },
            {
                date: "2026-12-03",
                title: "I tried two self-driving taxis. Here's what they're good for",
                body: "Florida major cities served by Waymo and Robotaxi. Catch one in Miami, Tampa and Orlando, but not in Vero Beach, Port St Lucie, Stuart or Fort Pierce.",
                category: "tech",
                tags: ["tried","selfdriving","taxis"],
                url: "https://www.tcpalm.com/story/opinion/columnists/laurence-reisman/2026/12/03/i-tried-two-self-driving-taxis-heres-what-theyre-good-for/93021328007/"
            },
            {
                date: "2026-12-03",
                title: "I tried two self-driving taxis. Here's what they're good for",
                body: "Florida major cities served by Waymo and Robotaxi. Catch one in Miami, Tampa and Orlando, but not in Vero Beach, Port St Lucie, Stuart or Fort Pierce.",
                category: "tech",
                tags: ["tried","selfdriving","taxis"],
                url: "https://www.heraldtribune.com/story/opinion/columnists/laurence-reisman/2026/12/03/i-tried-two-self-driving-taxis-heres-what-theyre-good-for/93021328007/"
            },
            {
                date: "2026-12-02",
                title: "Waymo is opening its robotaxi services to teens in 6 more cities",
                body: "Teens can now hail Waymo robotaxis in eight cities total.",
                category: "launch",
                tags: ["Waymo","opening","robotaxi"],
                url: "https://techcrunch.com/2026/12/02/waymo-is-opening-its-robotaxi-services-to-teens-in-six-more-cities/"
            },
            {
                date: "2026-12-02",
                title: "You can now hail a robotaxi through Uber in Las Vegas",
                body: "The robotaxis join those from Zoox and Waymo on the streets of Sin City.",
                category: "tech",
                tags: ["hail","robotaxi","through"],
                url: "https://arstechnica.com/cars/2026/12/you-can-now-hail-a-robotaxi-through-uber-in-las-vegas/"
            },
            {
                date: "2026-12-02",
                title: "Waymo Taps AMD for Onboard Computing as Robotaxi Network Expands",
                body: "Under a multiyear partnership, Waymo will use AMD's embedded processors, including x86 chips, for perception, planning and real-time vehicle control across its",
                category: "partnership",
                tags: ["Waymo","Taps","Onboard"],
                url: "https://analyticsindiamag.com/ai-news/waymo-taps-amd-for-onboard-computing-as-robotaxi-network-expands"
            },
            {
                date: "2026-12-02",
                title: "Automotive muscle, deployed: Waymo picks AMD x86 chips for its robotaxi brain, while Australia curbs its enthusiasm and waits at the kerb in the burbs and the CBD",
                body: "The Alphabet-owned robotaxi leader has signed a multiyear deal for AMD's high-performance x86 embedded processors to run perception, planning and vehicle control inside the...",
                category: "partnership",
                tags: ["Automotive","muscle","deployed"],
                url: "https://itwire.com/science-news/automotive/automotive-muscle-deployed-waymo-picks-amd-x86-chips-for-its-robotaxi-brain-while-australia-curbs-its-enthusiasm-and-waits-at-the-kerb-in-the-burbs-and-the-cbd"
            },
            {
                date: "2026-11-27",
                title: "Waymo Self-Driving Cars, History of Its Robotaxi Fleet",
                body: "Waymo began as Google's secret Self-Driving Car project in 2008. Take a look at every vehicle that helped build its robotaxi fleet.",
                category: "tech",
                tags: ["Waymo","SelfDriving","Cars"],
                url: "https://www.businessinsider.com/waymo-robotaxi-self-driving-cars-fleet-history-2026-11"
            },
            {
                date: "2026-11-26",
                title: "San Francisco Treat: Passenger Finds Loaded Handgun on Back Seat of Self-Driving Waymo Taxi",
                body: "A San Francisco man says he found a loaded handgun hidden in the back seat of a driverless Waymo Tuesday night, the latest in a string of incidents involving the robotaxi service.",
                category: "safety",
                tags: ["Francisco","Treat","Passenger"],
                url: "https://www.breitbart.com/tech/2026/11/26/san-francisco-treat-passenger-finds-loaded-handgun-on-back-seat-of-self-driving-waymo-taxi/"
            },
            {
                date: "2026-11-26",
                title: "San Francisco Treat: Passenger Finds Loaded Handgun on Back Seat of Self-Driving Waymo Taxi",
                body: "A San Francisco man says he found a loaded handgun hidden in the back seat of a driverless Waymo Tuesday night, the latest in a string of incidents involving the robotaxi service.",
                category: "safety",
                tags: ["Francisco","Treat","Passenger"],
                url: "https://www.breitbart.com/politics/2026/11/26/san-francisco-treat-passenger-finds-loaded-handgun-on-back-seat-of-self-driving-waymo-taxi/"
            },
            {
                date: "2026-11-26",
                title: "Waymo conquered city streets",
                body: "Waymo has paused US freeway rides after a California DMV ban and 11 construction-zone violations exposed high-speed blind spots in its autonomous driving.",
                category: "regulation",
                tags: ["Waymo","conquered","city"],
                url: "https://www.theverge.com/transportation/1042151/waymo-highway-ban-ai-safety-recalls"
            },
            {
                date: "2026-11-26",
                title: "Waymo Passenger Finds Loaded Handgun Riding Shotgun In Autonomous Taxi",
                body: "A Waymo passenger in San Francisco found a handgun in one of the company’s autonomous taxis while taking a ride.",
                category: "tech",
                tags: ["Waymo","Passenger","Finds"],
                url: "https://www.newsweek.com/waymo-passenger-finds-loaded-handgun-riding-shotgun-in-autonomous-taxi-12769433"
            },
            {
                date: "2026-11-20",
                title: "Why the robots are ditching Uber",
                body: "Waymo and Serve Robotics are ending their exclusive deals with Uber, threatening the ridehail giant’s ambition to become the default app for autonomous vehicles and robot delivery.",
                category: "partnership",
                tags: ["robots","ditching","Uber"],
                url: "https://www.theverge.com/transportation/1037667/waymo-serve-robotics-ditch-uber-autonomous-partnerships"
            },
            {
                date: "2026-11-19",
                title: "Regional: Waymo Resumes Service In Bay Area Following Storm Disruptions",
                body: "Waymo announced Thursday that its cars are back on the roads in the Bay Area after the autonomous vehicle company paused service across the region Wednesday amid stormy weather and flooding.",
                category: "tech",
                tags: ["Regional","Waymo","Resumes"],
                url: "https://www.sfgate.com/news/bayarea/article/regional-waymo-resumes-service-in-bay-area-22540112.php"
            },
            {
                date: "2026-11-19",
                title: "In Denver, Waymo soon will be joined by self-driving trucks, vehicles",
                body: "Denver will soon have more autonomous vehicles on its roads as Waymo expands -- despite some friction on the roads -- and other self-driving cars enter the market.",
                category: "expansion",
                tags: ["Denver","Waymo","soon"],
                url: "https://www.dailycamera.com/2026/11/19/waymo-driverless-vehicles-expansion-tickets/"
            },
            {
                date: "2026-11-18",
                title: "Waymo pulls driverless taxis from freeways across the US after California ban",
                body: "The autonomous driving company suspended driverless taxi rides on US highways days after California banned the vehicles on its own freeways",
                category: "tech",
                tags: ["Waymo","pulls","driverless"],
                url: "https://www.theguardian.com/technology/2026/nov/18/waymo-pulls-driverless-taxis-us-freeways"
            },
            {
                date: "2026-11-18",
                title: "California drivers trapped as Waymo vehicles stall in flooded roadways",
                body: "Social media videos show San Francisco drivers stuck in flooded roads as Waymo autonomous vehicles have difficulty navigating streets amid heavy rainfall in the Bay Area.",
                category: "tech",
                tags: ["California","drivers","trapped"],
                url: "https://nypost.com/2026/11/18/us-news/california-drivers-trapped-as-waymo-vehicles-stall-in-flooded-roadways/"
            },
            {
                date: "2026-11-18",
                title: "Waymo suspends freeway rides across US after California imposes safety restrictions",
                body: "Waymo has temporarily withdrawn its robotaxis from freeways across all 15 US markets after California regulators barred the Alphabet-owned company from operating on state highways. The decision follows repeated incidents involving construction zones and highway patrol vehicles, raising fresh questions about the reliability of its autonomous driving technology.",
                category: "safety",
                tags: ["Waymo","suspends","freeway"],
                url: "https://www.firstpost.com/tech/waymo-suspends-freeway-rides-across-us-after-california-imposes-safety-restrictions-14060986.html"
            },
            {
                date: "2026-11-18",
                title: "Waymo pauses robotaxi rides on freeways after California bars its driverless vehicles, citing an 'imminent hazard'",
                body: "California has barred Waymo from testing or operating driverless vehicles on state freeways, citing repeated incursions into active construction zones and an imminent public safety hazard. Waymo has paused freeway operations in its other markets and is reviewing performance.",
                category: "safety",
                tags: ["Waymo","pauses","robotaxi"],
                url: "https://www.livemint.com/companies/news/waymo-pauses-robotaxi-rides-on-us-freeways-after-california-bans-autonomous-vehicles-for-posing-an-imminent-hazard-11794967322655.html"
            },
            {
                date: "2026-11-18",
                title: "California DMV bars Waymo from driving on freeways",
                body: "Waymo's autonomous taxis can no longer operate on California's freeways due to an order from the state Department of Motor Vehicles.",
                category: "regulation",
                tags: ["California","bars","Waymo"],
                url: "https://www.latimes.com/business/story/2026-11-17/california-dmv-bars-waymo-from-driving-on-freeways"
            },
            {
                date: "2026-11-18",
                title: "Waymo halts robotaxi rides on U.S. freeways after California ban",
                body: "Suspension marks setback for Waymo, which has been pushing for rapid expansion after years of slow and steady growth",
                category: "expansion",
                tags: ["Waymo","halts","robotaxi"],
                url: "https://www.theglobeandmail.com/business/article-waymo-robotaxi-freeways-california-ban/"
            },
            {
                date: "2026-11-16",
                title: "Ivy City rally targets Waymo charging site after DC robotaxi bill stalls",
                body: "Ivy City residents protested a planned Waymo charging site near Crummell School after a D.C. Council committee declined to advance a driverless ride bill.",
                category: "tech",
                tags: ["City","rally","targets"],
                url: "https://wjla.com/news/local/ivy-city-waymo-charging-facility-northeast-washington-dc-alexander-crummell-school-empower-protest-robotaxi-driverless-cars-council-transportation-committee-autonomous-vehicles-public-safety-jobs"
            },
            {
                date: "2026-11-10",
                title: "Drivers keep hitting Waymos and taking off",
                body: "People keep crashing into Waymo's autonomous vehicles, experts provide two possible reasons why",
                category: "safety",
                tags: ["Drivers","keep","hitting"],
                url: "https://www.wistv.com/2026/11/10/drivers-keep-hitting-waymos-taking-off-police-records-show/"
            },
            {
                date: "2026-11-10",
                title: "Drivers keep hitting Waymos and taking off",
                body: "People keep crashing into Waymo's autonomous vehicles, experts provide two possible reasons why",
                category: "safety",
                tags: ["Drivers","keep","hitting"],
                url: "https://www.weau.com/2026/11/10/drivers-keep-hitting-waymos-taking-off-police-records-show/"
            },
            {
                date: "2026-11-10",
                title: "Drivers keep hitting Waymos and taking off",
                body: "People keep crashing into Waymo's autonomous vehicles, experts provide two possible reasons why",
                category: "safety",
                tags: ["Drivers","keep","hitting"],
                url: "https://www.live5news.com/2026/11/10/drivers-keep-hitting-waymos-taking-off-police-records-show/"
            },
            {
                date: "2026-11-06",
                title: "Snow, ice and no driver? Waymo's robotaxis face the ultimate winter test",
                body: "Waymo is preparing its autonomous vehicles for extreme weather through real-world, closed-course and simulated testing, including upcoming heavy-snow evaluations in Alaska.",
                category: "funding",
                tags: ["Snow","driver","Waymos"],
                url: "https://www.foxweather.com/extreme-weather/self-driving-cars-prepare-alaska-perilous-winter-climate"
            },
            {
                date: "2026-11-05",
                title: "Lyft to Expand Waymo Robotaxi Fleet in Nashville by Year-End",
                body: "US News is a recognized leader in college, grad school, hospital, mutual fund, and car rankings. Track elected officials, research health conditions, and find news you can use in politics, business, health, and education.",
                category: "funding",
                tags: ["Lyft","Expand","Waymo"],
                url: "https://www.usnews.com/news/top-news/articles/2026-11-05/lyft-to-expand-waymo-robotaxi-fleet-in-nashville-by-year-end"
            },
            {
                date: "2026-11-04",
                title: "Waymo co-CEO addresses scrapped Uber deal as rivalry between rideshare giants heats up",
                body: "Tekedra Mawakana said the plan to end an exclusive robotaxi partnership with Uber in Atlanta and Austin came after customer feedback for more consistency when ordering self-driving rides.",
                category: "partnership",
                tags: ["Waymo","coCEO","addresses"],
                url: "https://nypost.com/2026/11/04/business/waymo-co-ceo-addresses-scrapped-uber-deal-as-rivalry-between-rideshare-giants-heats-up/"
            },
            {
                date: "2026-11-04",
                title: "Waymo confirms it will start splitting with Uber in January 2028",
                body: "The split will set up direct competition in those markets, as Uber has many other autonomous vehicle partners on its network.",
                category: "partnership",
                tags: ["Waymo","confirms","start"],
                url: "https://techcrunch.com/2026/11/04/waymo-confirms-it-will-start-splitting-with-uber-in-january-2028/"
            },
            {
                date: "2026-11-04",
                title: "Waymo confirms it's shaking up its Uber relationship in January 2028",
                body: "The change will set up direct competition in those markets, as Uber has many other autonomous vehicle partners on its network.",
                category: "partnership",
                tags: ["Waymo","confirms","shaking"],
                url: "https://techcrunch.com/2026/11/04/waymo-confirms-its-shaking-up-its-uber-relationship-in-january-2028/"
            },
            {
                date: "2026-11-03",
                title: "Waymo expands to Torrance, Manhattan Beach and other corners of L.A. County",
                body: "The robotaxi company Waymo is expanding its Los Angeles service area into South Bay and adding popular destinations such as Universal Studios.",
                category: "expansion",
                tags: ["Waymo","expands","Torrance"],
                url: "https://www.latimes.com/business/story/2026-11-03/waymo-expands-to-torrance-manhattan-beach-other-corners-of-la-county"
            },
            {
                date: "2026-11-02",
                title: "Toyota to build Waymo self-driving taxis for Japan, UK and beyond",
                body: "A trip to London or Tokyo could soon include a ride in an autonomous Toyota bZ4X SUV driven by Waymo's self-driving tech.",
                category: "tech",
                tags: ["Toyota","build","Waymo"],
                url: "https://7news.com.au/motoring/toyota-to-build-waymo-self-driving-taxis-for-japan-uk-and-beyond-c-23107101"
            },
            {
                date: "2026-11-02",
                title: "Toyota to build Waymo self-driving taxis for Japan, UK and beyond",
                body: "A trip to London or Tokyo could soon include a ride in an autonomous Toyota bZ4X SUV driven by Waymo's self-driving tech.",
                category: "tech",
                tags: ["Toyota","build","Waymo"],
                url: "https://www.perthnow.com.au/lifestyle/motoring/toyota-to-build-waymo-self-driving-taxis-for-japan-uk-and-beyond-c-23107098"
            },
            {
                date: "2026-10-31",
                title: "Waymo in Japan: Driverless taxis launch planned for 2027 with Toyota partnership, local bZ4X EVs to be fitted with self-driving technology; UK expansion next",
                body: "Toyota Waymo partnership: Toyota and Waymo will begin testing a fleet of autonomous bZ4X electric vehicles in Japan in 2027, with expansion to the UK and other markets planned later. Toyota will manufacture and equip the vehicles at its Aichi plant, while Waymo will provide its fully autonomous driving technology.",
                category: "partnership",
                tags: ["Waymo","Japan","Driverless"],
                url: "https://economictimes.indiatimes.com/news/new-updates/waymo-in-japan-driverless-taxis-launch-planned-for-2027-with-toyota-partnership-local-bz4x-evs-to-be-fitted-with-self-driving-technology-uk-expansion-next/articleshow/135397478.cms"
            },
            {
                date: "2026-10-30",
                title: "Waymo’s next robotaxi is a purpose-built Toyota bZ4X",
                body: "Waymo and Toyota are partnering to build autonomous bZ4X robotaxis on the factory line in Japan, launching service in Tokyo in 2027 before expanding to the UK.",
                category: "partnership",
                tags: ["Waymos","next","robotaxi"],
                url: "https://www.theverge.com/transportation/1023112/waymos-next-robotaxi-is-a-purpose-built-toyota-bz4x"
            },
            {
                date: "2026-10-30",
                title: "Waymo teams up with Toyota to bring self-driving robotaxis to Japan, UK next in line",
                body: "Waymo is joining forces with Toyota to bring its autonomous driving technology to more international markets, starting with Japan in 2027. The partnership will see Toyota build electric bZ4X vehicles equipped with Waymo's self-driving system, with the UK also emerging as a potential market for future robotaxi operations.",
                category: "partnership",
                tags: ["Waymo","teams","Toyota"],
                url: "https://www.firstpost.com/auto/waymo-teams-up-with-toyota-to-bring-self-driving-robotaxis-to-japan-uk-next-in-line-14056623.html"
            },
            {
                date: "2026-10-30",
                title: "Waymo And Toyota Will Soon Start Testing Their Robotaxis In Japan",
                body: "Waymo and Toyota will start testing autonomous bZ4X vehicles in Japan next year. (edited)",
                category: "launch",
                tags: ["Waymo","Toyota","Soon"],
                url: "https://www.engadget.com/2301972/waymo-toyota-soon-start-testing-bz4x-robotaxis-japan/"
            },
            {
                date: "2026-10-28",
                title: "Waymo for Business now sends robotaxi receipts straight to Ramp",
                body: "‘An easier way to incorporate Waymo into work travel’: Waymo for Business now sends ride receipts straight to Ramp, ending manual expense filing.",
                category: "tech",
                tags: ["Waymo","Business","sends"],
                url: "https://thenextweb.com/news/waymo-for-business-ramp-expense-integration"
            },
            {
                date: "2026-10-27",
                title: "Stalled in D.C., Waymo turns to Virginia",
                body: "With its future unclear in the capital, the robotaxi company is also mapping roads in Northern Virginia and Baltimore.",
                category: "tech",
                tags: ["Stalled","Waymo","turns"],
                url: "https://www.washingtonpost.com/technology/2026/10/27/stalled-dc-waymo-turns-virginia/"
            },
            {
                date: "2026-10-22",
                title: "Elon Musk's Tesla eyes transportation 'domination' as Cybercab expansion heats up competition with Waymo",
                body: "Elon Musk's Tesla is gearing up to expand its gold-colored Cybercab robotaxi service beyond Austin, Tex., next month, with an exec saying the automaker is planning transportation \"domination.\"",
                category: "expansion",
                tags: ["Elon","Musks","Tesla"],
                url: "https://nypost.com/2026/10/22/business/elon-musks-tesla-eyes-transportation-domination-as-cybercab-expansion-heats-up-competition-with-waymo/"
            },
            {
                date: "2026-10-21",
                title: "Tesla Posted Video of Its Robotaxi Avoiding Collisions With Rivals",
                body: "Tesla posted video clips of its robotaxi slowing down for a Waymo robotaxi and an Avride vehicle driving into its path.",
                category: "tech",
                tags: ["Tesla","Posted","Video"],
                url: "https://www.businessinsider.com/tesla-robotaxi-avoiding-collision-rivals-waymo-avride-video-2026-10"
            },
            {
                date: "2026-10-20",
                title: "Waymo plans to boost self-driving fleet to 20K vehicles by next year: report",
                body: "Waymo is reportedly planning to boost the size of its robotaxi fleet to 20,000 vehicles by the end of next year – an increase meant to fuel the Alphabet-owned firm’s nationwide expansion.",
                category: "tech",
                tags: ["Waymo","plans","boost"],
                url: "https://nypost.com/2026/10/20/business/waymo-plans-to-boost-self-driving-fleet-to-20k-vehicles-by-next-year-report/"
            },
            {
                date: "2026-10-20",
                title: "Waymo to launch autonomous ride-hailing in Madrid next year",
                body: "Waymo, Alphabet's autonomous driving unit, plans to launch a fully autonomous ride-hailing service in Spain's Madrid region in 2027, its first deployment in the country, it said on Tuesday.\n...",
                category: "launch",
                tags: ["Waymo","launch","autonomous"],
                url: "https://www.marketscreener.com/news/waymo-to-launch-autonomous-ride-hailing-in-madrid-next-year-ce785cd8db8bf523"
            },
            {
                date: "2026-10-19",
                title: "St. Paul seeks study of autonomous vehicles",
                body: "The council calls for a regulatory framework in advance of Waymo's arrival.",
                category: "regulation",
                tags: ["Paul","seeks","study"],
                url: "https://www.twincities.com/2026/10/19/st-paul-study-autonomous-vehicles/"
            },
            {
                date: "2026-10-19",
                title: "Is Waymo a threat to national security of US?",
                body: "Waymo's order of thousands of Chinese-built electric vehicles to expand its US robotaxi fleet has raised national security and fair competition concerns among US lawmakers.",
                category: "funding",
                tags: ["Waymo","threat","national"],
                url: "https://www.newsbytesapp.com/news/business/waymo-s-chinese-ev-order-sparks-national-security-concerns-in-us/story"
            },
            {
                date: "2026-10-19",
                title: "Waymo has ordered thousands of Chinese-made cars to expand its US robotaxi fleet",
                body: "Alphabet-owned Waymo is using Chinese-built vehicles to rapidly expand its nationwide robotaxi fleet – a controversial strategy that risks drawing the ire of US lawmakers who want to ban Chinese vehicles entirely.",
                category: "expansion",
                tags: ["Waymo","ordered","thousands"],
                url: "https://nypost.com/2026/10/19/business/waymo-has-ordered-thousands-of-chinese-made-cars-to-expand-its-us-robotaxi-fleet/"
            },
            {
                date: "2026-10-16",
                title: "Waymo to launch first phase of driverless taxi testing in Toronto with service expected in 2028",
                body: "Autonomous vehicle operator Waymo is officially coming to Canada with the driverless ride-hailing service expected to launch in Toronto in 2028, the company says.",
                category: "launch",
                tags: ["Waymo","launch","first"],
                url: "https://www.cbc.ca/news/canada/toronto/waymo-autonomous-driving-robotaxi-toronto-2028-9.7383437"
            },
            {
                date: "2026-10-16",
                title: "Runnin’ through the 6 with my Waymos.",
                body: "Waymo announced that it’s coming to Canada — Toronto to be exact — with the goal of welcoming the first riders in 2028. The robotaxi company, flush with cash but still unprofitable, is increasingly looking at cities outside the US as it seeks to scale its operations. Waymo says it will start with data-gathering, manually driven cars before transitioning to fully autonomous ones. And once it starts its commercial service, Toronto-based Element Fleet Management will handle all the charging, cleani",
                category: "funding",
                tags: ["Runnin","through","Waymos"],
                url: "https://www.theverge.com/transportation/1012941/runnin-through-the-6-with-my-waymos"
            },
            {
                date: "2026-10-16",
                title: "Self-driving taxi company Waymo to launch in Toronto, plans to begin service in 2028",
                body: "California-based Alphabet subsidiary approved to participate in Ontario’s autonomous vehicle pilot program",
                category: "launch",
                tags: ["Selfdriving","taxi","company"],
                url: "https://www.theglobeandmail.com/business/article-waymo-to-launch-in-toronto-begin-service-in-2028/"
            },
            {
                date: "2026-10-15",
                title: "Driverless rideshares: Minneapolis City Council fails to override mayor's ordinance veto",
                body: "The Minneapolis City Council failed to override Mayor Jacob Frey’s veto of an ordinance that would require autonomous vehicles — such as ones run by Waymo — to have a person in them while operating.",
                category: "tech",
                tags: ["Driverless","rideshares","Minneapolis"],
                url: "https://www.fox9.com/news/driverless-rideshares-minneapolis-city-council-fails-override-mayors-ordinance-veto"
            },
            {
                date: "2026-10-13",
                title: "Elon Musk accuses Waymo cars of being pet destroyers in robotaxi dig",
                body: "Elon Musk accused Waymo cars of being \"pet destroyers\" while touting a Tesla robotaxi update designed to detect animals in tough nighttime driving conditions.",
                category: "partnership",
                tags: ["Elon","Musk","accuses"],
                url: "https://www.foxbusiness.com/fox-news-tech/elon-musk-calls-waymo-cars-pet-destroyers-robotaxi-rivals-clash-over-safety"
            },
            {
                date: "2026-10-12",
                title: "Elon Musk Calls Waymo Robotaxis 'Pet Destroyers' Says Tesla Has a Fix",
                body: "Elon Musk took a dig at Waymo's spate of collisions with stray animals and said that Tesla Robotaxi figured out how to avoid running over pets.",
                category: "tech",
                tags: ["Elon","Musk","Calls"],
                url: "https://www.businessinsider.com/elon-musk-tesla-robotaxi-waymo-rival-pet-destroyers-2026-10"
            },
            {
                date: "2026-10-11",
                title: "Waymo makes case for robotaxi safety citing its data, including in Atlanta",
                body: "Driverless vehicles can be unnerving, but Waymo's research says its cars have a better safety record than human drivers.",
                category: "safety",
                tags: ["Waymo","makes","case"],
                url: "https://www.ajc.com/news/2026/10/waymo-safety-study-atlanta/"
            },
            {
                date: "2026-10-10",
                title: "Waymo robotaxi bill in DC sparks union workers' protest over jobs",
                body: "Waymo robotaxis in Washington, D.C., face pushback from union workers and rideshare drivers who say driverless cars will eliminate jobs and hurt their communities.",
                category: "tech",
                tags: ["Waymo","robotaxi","bill"],
                url: "https://www.foxnews.com/politics/workers-erupt-over-dc-plan-bring-robotaxis-city-streets-this-bulls"
            },
            {
                date: "2026-10-09",
                title: "St. Paul City Council president seeks rules around Waymo",
                body: "If and when Waymo comes to the capital city, the driverless \"robotaxi\" car network may find way more regulations than it counted on.",
                category: "regulation",
                tags: ["Paul","City","Council"],
                url: "https://www.twincities.com/2026/10/09/st-paul-council-rules-waymo/"
            },
            {
                date: "2026-10-08",
                title: "Waymo closes a $5bn loan, its first debt deal, to fund robotaxi growth",
                body: "Pimco, Blackstone and Sixth Street led the $5bn Waymo loan, its first debt deal. Bloomberg reported it priced at 5.25 points over the benchmark.",
                category: "funding",
                tags: ["Waymo","closes","loan"],
                url: "https://thenextweb.com/news/waymo-loan-5bn-first-debt-financing-pimco-blackstone"
            },
            {
                date: "2026-10-08",
                title: "Alphabet's Waymo secures $5 billion term loan to accelerate expansion",
                body: "Oct 8 (Reuters) - ⁠Alphabet's self-driving unit Waymo ⁠on Thursday said it has ‌closed a $5 billion term loan, marking the company's first debt financing ​as it looks ⁠to expand its ⁠autonomous ride-hailing service across the ⁠US and ‌the world.",
                category: "expansion",
                tags: ["Alphabets","Waymo","secures"],
                url: "https://www.thestar.com.my/tech/tech-news/2026/10/08/alphabet039s-waymo-secures-5-billion-term-loan-to-accelerate-expansion"
            },
            {
                date: "2026-10-08",
                title: "Alphabet's Waymo secures $5 billion term loan to accelerate expansion",
                body: "Alphabet's self-driving unit Waymo on Thursday said it has closed a $5 billion term loan, marking the company's first debt financing as it looks to expand its autonomous ride-hailing service across...",
                category: "expansion",
                tags: ["Alphabets","Waymo","secures"],
                url: "https://www.marketscreener.com/news/alphabet-s-waymo-secures-5-billion-term-loan-to-accelerate-expansion-ce785ddfdb81f623"
            },
            {
                date: "2026-10-06",
                title: "App drivers rally against Robotaxi expansion in DC",
                body: "Dozens of Uber drivers, union workers and faith leaders gathered Tuesday outside the John Wilson Building to rally against a proposal that would bring Waymo and other autonomous driving services to the city.",
                category: "tech",
                tags: ["drivers","rally","against"],
                url: "https://wtop.com/dc/2026/10/app-drivers-rally-against-robotaxi-expansion-in-dc/"
            },
            {
                date: "2026-10-06",
                title: "Waymo starts driverless rides in Detroit; public service planned",
                body: "Waymo has started fully autonomous rides in Detroit but isn't ready to open its robotaxi service to the public yet.",
                category: "launch",
                tags: ["Waymo","starts","driverless"],
                url: "https://www.freep.com/story/money/cars/2026/10/06/waymo-detroit-autonomous-drives/92122630007/"
            },
            {
                date: "2026-10-06",
                title: "Waymo begins fully autonomous driving in Detroit -- what to know",
                body: "If you spot a Waymo in Detroit without a human driver behind the wheel, there’s no need to panic — the robotaxi service has officially rolled out fully autonomous driving in the city on Tuesday.",
                category: "launch",
                tags: ["Waymo","begins","fully"],
                url: "https://www.clickondetroit.com/news/local/2026/10/06/waymo-begins-fully-autonomous-driving-in-detroit-what-to-know/"
            },
            {
                date: "2026-10-05",
                title: "L.A. has more driverless cars, and more crashes. A look at the data",
                body: "As the robotaxi race heats up across the country, key players including Waymo, Zoox and Tesla claim their technology is safer than human drivers.",
                category: "safety",
                tags: ["driverless","cars","crashes"],
                url: "https://www.latimes.com/business/story/2026-10-05/la-has-more-driverless-cars-more-crashes-look-at-data"
            },
            {
                date: "2026-10-05",
                title: "Elon Musk admits that Tesla Robotaxis have a 'cat problem'; and one which Google’s Waymo does not ‘agree’ with",
                body: "Elon Musk has acknowledged that Tesla’s Robotaxi service is struggling to operate late into the night because its vehicles have trouble spotting small",
                category: "tech",
                tags: ["Elon","Musk","admits"],
                url: "https://timesofindia.indiatimes.com/technology/tech-news/elon-musk-admits-that-tesla-robotaxis-have-a-cat-problem-and-one-which-googles-waymo-does-not-agree-with/articleshow/134684762.cms"
            },
            {
                date: "2026-10-03",
                title: "Minneapolis council member mocked for saying Waymo is killing cats",
                body: "Minneapolis city council member Jason Chavez claims Waymo autonomous vehicles are killing cats, urging a human operator mandate. Mayor Jacob Frey plans to veto the ordinance.",
                category: "tech",
                tags: ["Minneapolis","council","member"],
                url: "https://www.foxnews.com/politics/blue-state-councilman-mocked-claiming-self-driving-cars-murdering-pets-hide-your-cats"
            },
            {
                date: "2026-10-02",
                title: "Minneapolis Mayor on robotaxi regulation veto: ‘Doesn’t make sense’",
                body: "One day after the Minneapolis City Council approved an ordinance that would require autonomous vehicles – such as ones run by Waymo – to have a person in them while operating, Minneapolis Mayor Jacob Frey spoke with FOX 9's All Day to explains why he's vetoing the increased regulations.",
                category: "regulation",
                tags: ["Minneapolis","Mayor","robotaxi"],
                url: "https://www.fox9.com/news/minneapolis-mayor-robotaxi-regulation-veto-doesnt-make-sense-oct-2-2026"
            },
            {
                date: "2026-10-02",
                title: "Switzerland’s first robotaxi takes to the road",
                body: "Passengers in Zurich’s Furttal valley can now book rides in self-driving cars. The pilot scheme, called Iamo, is Switzerland’s first robotaxi service open to the public, according to the canton.\nhttps://www.youtube.com/watch?v=s1chjYM98UM&t=27s\nThree electric self-driving cars are operating between around 100 designated stops in Boppelsen, Dänikon, Hüttikon and Otelfingen, four municipalities in the canton of Zurich.\nHow does it work?\nPassengers must download the Iamo app, whose name stands for ",
                category: "funding",
                tags: ["Switzerlands","first","robotaxi"],
                url: "https://lenews.ch/2026/10/02/switzerlands-first-robotaxi-takes-to-the-road/"
            },
            {
                date: "2026-10-02",
                title: "Lyft Launches Depot for Waymo Self-Driving Cars in Nashville",
                body: "Flexdrive, Lyft's arm, launches a Nashville depot for Waymo's self-driving cars, enhancing robotaxi maintenance and job opportunities.",
                category: "launch",
                tags: ["Lyft","Launches","Depot"],
                url: "https://www.businessinsider.com/lyft-opens-depot-waymo-self-driving-cars-nashville-2026-10"
            },
            {
                date: "2026-09-26",
                title: "Waymo Self-Driving Taxi Review | Making peace with autonomous driving technology",
                body: "Waymo is a game changer for short, inner-city rides where accessibility and women’s safety are priorities.",
                category: "safety",
                tags: ["Waymo","SelfDriving","Taxi"],
                url: "https://www.thehindu.com/sci-tech/technology/waymo-self-driving-taxi-review-making-peace-with-autonomous-driving-technology/article71507319.ece"
            },
            {
                date: "2026-09-22",
                title: "Vendors Stunned as Driverless Waymo Goes Rogue at Market",
                body: "The robotaxi dodged barricades and ignored signs as it drove through the upscale South Pearl Street Farmers Market.",
                category: "partnership",
                tags: ["Vendors","Stunned","Driverless"],
                url: "https://www.thedailybeast.com/vendors-stunned-as-driverless-waymo-goes-rogue-at-market-in-denver/"
            },
            {
                date: "2026-09-22",
                title: "Waymo's latest expansion strategy: teenagers",
                body: "Waymo is opening its robotaxi service to teenagers aged 13 to 17 in Nashville, its second city the offer rides to minors.",
                category: "launch",
                tags: ["Waymos","latest","expansion"],
                url: "https://techcrunch.com/2026/09/22/waymos-latest-expansion-strategy-teenagers/"
            },
            {
                date: "2026-09-22",
                title: "Robotaxis Aren't Always A Smooth Ride",
                body: "Waymo, Xoox and Tesla are in the process of expanding their robotaxi offerings, but some riders have experienced sudden stops, wrong turns and crashes.",
                category: "expansion",
                tags: ["Robotaxis","Arent","Always"],
                url: "https://www.engadget.com/2262080/robotaxi-what-passengers-should-look-out-for/"
            },
            {
                date: "2026-09-20",
                title: "Group pushes to bring driverless Waymos to NY after anti-robotaxi study falls flat",
                body: "A new nonprofit is pushing to bring driverless robotaxies like Waymo to the Empire State after a study that aimed to prove the vehicles were dangerous fell...",
                category: "funding",
                tags: ["Group","pushes","bring"],
                url: "https://nypost.com/2026/09/20/us-news/group-pushes-to-bring-driverless-waymos-to-ny-after-anti-robotaxi-study-falls-flat/"
            },
            {
                date: "2026-09-18",
                title: "Alphabet’s Waymo to deploy fully autonomous ride‑hailing service in Singapore in 2028",
                body: "SINGAPORE, Sept 18 — Alphabet’s autonomous‑driving company Waymo said today it will launch a fully driverless ride‑hailing service in Singapore in 2028, marking its first...",
                category: "launch",
                tags: ["Alphabets","Waymo","deploy"],
                url: "https://www.malaymail.com/news/singapore/2026/09/18/alphabets-waymo-to-deploy-fully-autonomous-ridehailing-service-in-singapore-in-2028/235681"
            },
            {
                date: "2026-09-18",
                title: "Alphabet-owned Waymo to launch autonomous ride-hailing service in Singapore by 2028",
                body: "Waymo says its first vehicles are expected to arrive in Singapore in the coming months.",
                category: "launch",
                tags: ["Alphabetowned","Waymo","launch"],
                url: "https://www.channelnewsasia.com/singapore/autonomous-vehicle-av-waymo-transport-6393631"
            },
            {
                date: "2026-09-18",
                title: "Waymo to bring autonomous ride-hailing to Singapore in 2028",
                body: "SINGAPORE, Sept 18 (Reuters) - ⁠Alphabet's autonomous driving unit Waymo will roll ⁠out its autonomous all-electric ride-hailing service in Singapore by ‌2028, Waymo announced on Friday, marking its first entry into Southeast Asia.",
                category: "tech",
                tags: ["Waymo","bring","autonomous"],
                url: "https://www.thestar.com.my/tech/tech-news/2026/09/18/waymo-to-bring-autonomous-ride-hailing-to-singapore-in-2028"
            },
            {
                date: "2026-09-17",
                title: "Video shows Waymo autonomous car blocking Phoenix traffic in flood",
                body: "A video shows a Waymo driverless taxi trapped in an \"AI loop\" while trying to navigate a flooded road in Phoenix, holding up local traffic.",
                category: "tech",
                tags: ["Video","shows","Waymo"],
                url: "https://www.foxbusiness.com/technology/video-shows-waymo-driverless-vehicle-stuck-ai-loop-flooded-phoenix-street"
            },
            {
                date: "2026-09-17",
                title: "Your robotaxi might be a narc",
                body: "Waymo called the cops on two passengers after detecting a gun in the vehicle. The incident raises questions about the limits of privacy inside an autonomous vehicle.",
                category: "funding",
                tags: ["Your","robotaxi","might"],
                url: "https://www.theverge.com/transportation/996863/robotaxi-waymo-police-privacy-surveillance"
            },
            {
                date: "2026-09-16",
                title: "Former Waymo CFO jumps to self-driving startup Wayve",
                body: "Elisa de Martel, who left her position as chief financial officer at Alphabet's autonomous vehicle company Waymo in January, will be based out of Silicon Valley.",
                category: "launch",
                tags: ["Former","Waymo","jumps"],
                url: "https://techcrunch.com/2026/09/16/former-waymo-cfo-jumps-to-self-driving-startup-wayve/"
            },
            {
                date: "2026-09-16",
                title: "Waymo in Minneapolis: City council considers ordinance that could ban driverless rideshares",
                body: "Waymo has been testing its autonomous vehicles in Minneapolis for months, eyeing a launch in the city. Now, a proposed Minneapolis City Council ordinance could complicate those plans.",
                category: "launch",
                tags: ["Waymo","Minneapolis","City"],
                url: "https://www.fox9.com/news/waymo-minneapolis-city-council-considers-ordinance-could-ban-driverless-rideshares"
            },
            {
                date: "2026-09-16",
                title: "Waymo Is Scaling Robotaxis. But Consumer Cars Could Be The Real Prize.",
                body: "Google stock could gain as Waymo expands robotaxi, improves economics and explores licensing AV driving technology for consumer cars.",
                category: "expansion",
                tags: ["Waymo","Scaling","Robotaxis"],
                url: "https://www.investors.com/news/technology/google-stock-waymo-robotaxi-auto-makers-licensing/"
            },
            {
                date: "2026-09-15",
                title: "Waymo says it will launch in Japan in 2027.",
                body: "The robotaxi company is partnering with taxi operator Nihon Kotsu and ride hailing app GO to offer on demand, 24/7 self-driving rides through both the Waymo and GO apps in 2027. Waymo has been testing its vehicles in Tokyo since 2025, but this is the first time it’s put an official date on the launch of its commercial robotaxi service. The company is eyeing additional overseas markets, including London and Munich.\n[Link: Opening our doors to Tokyo riders in 2027 with Nihon Kotsu and GO | https:/",
                category: "partnership",
                tags: ["Waymo","says","launch"],
                url: "https://www.theverge.com/transportation/995408/waymo-says-it-will-launch-in-japan-in-2027"
            },
            {
                date: "2026-09-15",
                title: "Waymo, Japanese partners target driverless taxi service in Tokyo in 2027",
                body: "TOKYO, Sept 15 (Reuters) - Alphabet's ⁠autonomous driving unit Waymo, Japanese taxi app operator ⁠GO and taxi company Nihon Kotsu said on ‌Tuesday they aim to launch Japan's first fully autonomous commercial taxi service in Tokyo in 2027.",
                category: "partnership",
                tags: ["Waymo","Japanese","partners"],
                url: "https://www.thestar.com.my/tech/tech-news/2026/09/15/waymo-japanese-partners-target-driverless-taxi-service-in-tokyo-in-2027"
            },
            {
                date: "2026-09-15",
                title: "Waymo to start Tokyo robotaxi service next year in Asia push",
                body: "Autonomous driving was long seen as a pipe dream in Japan, where the streets are narrow and crowded, and regulation is notoriously strict.",
                category: "launch",
                tags: ["Waymo","start","Tokyo"],
                url: "https://www.japantimes.co.jp/business/2026/09/15/companies/waymo-tokyo-robotaxi-launch/"
            },
            {
                date: "2026-09-14",
                title: "Waymo's Robotaxis Are Now Available In Las Vegas",
                body: "Waymo's fully autonomous rides will initially serve those around the city’s main strip.",
                category: "tech",
                tags: ["Waymos","Robotaxis","Available"],
                url: "https://www.engadget.com/2257970/waymo-robotaxis-are-now-available-in-las-vegas/"
            },
            {
                date: "2026-09-14",
                title: "Waymo to bring autonomous ride-hailing to Las Vegas",
                body: "Sept 14 (Reuters) - Alphabet's ⁠self-driving unit Waymo said on Monday it will ⁠offer rides to the general public in Las Vegas, ‌marking its first foray into Nevada, as it expands its robotaxi service in more U.S. states.",
                category: "expansion",
                tags: ["Waymo","bring","autonomous"],
                url: "https://www.thestar.com.my/tech/tech-news/2026/09/15/waymo-to-bring-autonomous-ride-hailing-to-las-vegas"
            },
            {
                date: "2026-09-14",
                title: "Waymo opens robotaxi service in Las Vegas",
                body: "Las Vegas will be Waymo's 15th commercial robotaxi market.",
                category: "launch",
                tags: ["Waymo","opens","robotaxi"],
                url: "https://techcrunch.com/2026/09/14/waymo-opens-robotaxi-service-in-las-vegas/"
            },
            {
                date: "2026-09-13",
                title: "Waymo pulls over, calls cops on riders with a ghost gun",
                body: "Your robotaxi can and will snitch on you.",
                category: "tech",
                tags: ["Waymo","pulls","calls"],
                url: "https://www.theverge.com/transportation/994405/waymo-pulls-over-calls-cops-on-riders-with-a-ghost-gun"
            },
            {
                date: "2026-09-12",
                title: "Waymo pulls over, calls police on juvenile riders who had 'ghost gun,' authorities say",
                body: "LOS ANGELES — Two young people riding in an autonomous vehicle were arrested in San Francisco after authorities allegedly found them in possession of an illegal \"ghost gun.\" San Francisco Police Department did not identify the operator of the autonomous vehicle, but a Waymo spokesperson confirmed to the Los Angeles Times that the incident involved one of its cars. The company pulled the car ...",
                category: "safety",
                tags: ["Waymo","pulls","calls"],
                url: "https://www.spokesman.com/stories/2026/sep/12/waymo-pulls-over-calls-police-on-juvenile-riders-w/"
            },
            {
                date: "2026-09-12",
                title: "Juveniles riding in Waymo arrested after police find a 'ghost gun'",
                body: "Two young people riding in an autonomous vehicle were arrested in San Francisco after authorities allegedly found them in possession of an illegal “ghost gun.”",
                category: "tech",
                tags: ["Juveniles","riding","Waymo"],
                url: "https://www.latimes.com/california/story/2026-09-12/juveniles-riding-in-waymo-arrested-after-police-find-ghost-gun"
            },
            {
                date: "2026-09-11",
                title: "Tesla Cybercabs turn up in NYC.",
                body: "Miami is looking like the next market for Elon Musk’s steering-wheel-less autonomous vehicles. But a few of the gold two-seaters were spotted in New York City — albeit with steering wheels and human safety monitors driving manually. It’s likely just a marketing maneuver, since fully autonomous vehicles are prohibited in New York. Governor Kathy Hochul recently reversed a decision to allow Waymo to deploy its vehicles outside the city after pushback from labor groups.\n[Link: Autonomous Tesla Cybe",
                category: "launch",
                tags: ["Tesla","Cybercabs","turn"],
                url: "https://www.theverge.com/transportation/994206/tesla-cybercabs-turn-up-in-nyc"
            },
            {
                date: "2026-09-11",
                title: "Zoox is taking on Waymo in San Francisco with free rides and a very different robotaxi",
                body: "San Francisco has become one of the industry's key test markets, but it has also exposed the risks of deploying autonomous vehicles in dense city traffic. Cruise...",
                category: "launch",
                tags: ["Zoox","taking","Waymo"],
                url: "https://www.techspot.com/news/113819-zoox-taking-waymo-san-francisco-free-rides-different.html"
            },
            {
                date: "2026-09-10",
                title: "LiDAR's Falling Costs Challenge Tesla's Robotaxi Valuation, Consider TSLQ",
                body: "Tesla, Inc. looks overvalued as FSD/robotics hype outpaces margins and cash flow amid Waymo competition. Click for more on TSLA and TSLQ.",
                category: "funding",
                tags: ["LiDARs","Falling","Costs"],
                url: "https://seekingalpha.com/article/4945028-lidar-falling-costs-challenge-tesla-robotaxi-valuation-consider-tslq"
            },
            {
                date: "2026-09-08",
                title: "Pony.ai CEO James Peng thinks robotaxis will be widespread within five years",
                body: "While Waymo dominates the robotaxi conversation in the U.S., Chinese robotaxi firms like Pony.ai are gaining ground almost everywhere else.",
                category: "tech",
                tags: ["Ponyai","James","Peng"],
                url: "https://fortune.com/2026/09/08/pony-ai-ceo-robotaxis-five-years/"
            },
            {
                date: "2026-09-07",
                title: "Waymo And Zoox Robotaxi Test Drivers Left Injured From Self-Driving Cars",
                body: "As the world of self-driving cars and robotaxis continues to expand, Waymo and Zoox test drivers have been left with injuries due to hard braking events.",
                category: "expansion",
                tags: ["Waymo","Zoox","Robotaxi"],
                url: "https://www.bgr.com/2250421/robotaxi-waymo-zoox-test-drive-problem-injuries/"
            },
            {
                date: "2026-09-05",
                title: "Waymo's expanding autonomous robotaxi service has supporters",
                body: "Your morning catch-up: Waymo is expanding, L.A.'s famed Pershing Square is renamed after Biddy Mason and more big stories.",
                category: "expansion",
                tags: ["Waymos","expanding","autonomous"],
                url: "https://www.latimes.com/california/newsletter/2026-09-05/waymos-expanding-autonomous-robotaxi-service-has-supporters-cheeing-its-expansion"
            },
            {
                date: "2026-09-04",
                title: "Tesla Cybercab finally hits the roads after two-year wait — but I’m not convinced its driverless cars will catch Waymo, whatever the Robotaxi data says",
                body: "Quiet launch event sees Cybercab join the public fleet",
                category: "launch",
                tags: ["Tesla","Cybercab","finally"],
                url: "https://www.techradar.com/vehicle-tech/hybrid-electric-vehicles/tesla-cybercab-finally-hits-the-roads-after-two-year-wait-but-im-not-convinced-its-driverless-cars-will-catch-waymo-whatever-the-robotaxi-data-says"
            },
            {
                date: "2026-09-04",
                title: "Tesla’s wildest ride yet: Musk puts steering-wheel-free Cybercabs on Austin streets, daring Americans to let go",
                body: "Elon Musks Tesla has begun testing a new generation of Cybercabs on Austin streets that have neither steering wheels nor brake pedals, placing full control in the autonomous system. The rollout is a major test of Teslas robotaxi ambitions as the company faces public scepticism, regulatory scrutiny and fierce competition from Waymo.",
                category: "regulation",
                tags: ["Teslas","wildest","ride"],
                url: "https://economictimes.indiatimes.com/news/international/global-trends/teslas-wildest-ride-yet-musk-puts-steering-wheel-free-cybercabs-on-austin-streets-daring-americans-to-let-go/articleshow/133754080.cms"
            },
            {
                date: "2026-09-04",
                title: "Tesla’s Cybercab hits Austin streets, taking aim at Uber and Waymo",
                body: "TEXAS, Sept 4 — Electric-vehicle maker Tesla announced the debut of its self-driving robotaxi, dubbed “Cybercab,” yesterday in a bid to compete with the likes of Uber and...",
                category: "tech",
                tags: ["Teslas","Cybercab","hits"],
                url: "https://www.malaymail.com/news/tech-gadgets/2026/09/04/teslas-cybercab-hits-austin-streets-taking-aim-at-uber-and-waymo/233874"
            },
            {
                date: "2026-09-02",
                title: "Waymo expands driverless robotaxi service to 3 major US cities",
                body: "Waymo announced it is gradually opening driverless rides to users in Denver, San Diego and Tampa after tens of thousands signed up for access.",
                category: "partnership",
                tags: ["Waymo","expands","driverless"],
                url: "https://www.foxbusiness.com/lifestyle/waymo-expands-driverless-robotaxi-service-3-major-us-cities"
            },
            {
                date: "2026-09-02",
                title: "Waymo is a magnet for parking tickets.",
                body: "The robotaxi company has accrued more than 8,300 violations in San Francisco since January 2025, according to records obtained by Gazetteer. On average, that’s about 103 tickets a week. Most of the violations appear to be for parking in locations reserved for tour buses, obstructing traffic, or blocking bike lanes.\n[Link: Waymo has been slapped with more than 8,300 parking tickets since January 2025 | https://sf.gazetteer.co/waymo-has-been-slapped-with-more-than-8300-parking-tickets-since-januar",
                category: "tech",
                tags: ["Waymo","magnet","parking"],
                url: "https://www.theverge.com/transportation/988737/waymo-is-a-magnet-for-parking-tickets"
            },
            {
                date: "2026-09-02",
                title: "Who leaves a pig head in the back of a Waymo?",
                body: "Scratch that: who leaves two pig heads in the back of a Waymo? Throw-up, leftover joints, even the occasional doo-doo — I can understand how some of these things can be left behind for the robotaxi cleaner. But pig heads?\n[Link: Cleaning Up Poop: The Human Labor Behind Waymo | https://bayareacurrent.com/theres-a-lot-of-cleaning-up-poop-a-depot-worker-on-the-human-labor-behind-waymos-autonomous-vehicles/ | Bay Area Current]",
                category: "partnership",
                tags: ["leaves","head","back"],
                url: "https://www.theverge.com/transportation/988562/who-leaves-a-pig-head-in-the-back-of-a-waymo"
            },
            {
                date: "2026-09-01",
                title: "Robotaxi company Waymo to map Cincinnati and Northern Kentucky",
                body: "Waymo, the self-driving taxi service, is mapping downtown Cincinnati and surrounding areas, including Northern Kentucky, officials said Sept. 1.",
                category: "tech",
                tags: ["Robotaxi","company","Waymo"],
                url: "https://www.cincinnati.com/story/news/2026/09/01/robotaxi-company-waymo-to-map-cincinnati-and-northern-kentucky/91569086007/"
            },
            {
                date: "2026-09-01",
                title: "Waymo Expands Robotaxi Service to 3 More U.S. Cities as Zoox and Tesla Race to Catch Up",
                body: "Waymo is widening the gap with its robotaxi rivals. Alphabet’s autonomous driving company is launching driverless rides for customers in San Diego, Tampa, and Denver, bringing commercial operations to Colorado for the first time. The move comes as Amazon-owned Zoox prepares to test in two more cities and Tesla gets ready to reveal new details",
                category: "launch",
                tags: ["Waymo","Expands","Robotaxi"],
                url: "https://techstartups.com/2026/09/01/waymo-expands-robotaxi-service-to-3-more-u-s-cities-as-zoox-and-tesla-race-to-catch-up/"
            },
            {
                date: "2026-09-01",
                title: "Waymo goes on offense ahead of Tesla's Cybercab launch",
                body: "Waymo argued that fully autonomous vehicles aren't possible without using a mix of sensors and warned that pure end-to-end AI systems aren't safe enough.",
                category: "launch",
                tags: ["Waymo","goes","offense"],
                url: "https://techcrunch.com/2026/09/01/waymo-goes-on-offense-ahead-of-teslas-cybercab-launch/"
            },
            {
                date: "2026-08-29",
                title: "What happens if the Waymo computer fails?",
                body: "Waymo reveals its robotaxi computer system with dual redundant processors, backup braking and steering designed to keep the autonomous vehicle safe if hardware fails.",
                category: "partnership",
                tags: ["What","happens","Waymo"],
                url: "https://www.foxnews.com/tech/what-happens-waymo-computer-fails"
            },
            {
                date: "2026-08-28",
                title: "Amazon Takes on Waymo and Tesla With Massive Robotaxi Launch in San Francisco. What That Means for AMZN Stock.",
                body: "Amazon-backed Zoox is launching robotaxis in San Francisco, taking on Waymo and Tesla as the ride-hailing market races toward $514 billion by 2031.",
                category: "launch",
                tags: ["Amazon","Takes","Waymo"],
                url: "https://www.barchart.com/story/news/4324112/amazon-takes-on-waymo-and-tesla-with-massive-robotaxi-launch-in-san-francisco-what-that-means-for-amzn-stock"
            },
            {
                date: "2026-08-28",
                title: "Waymo in Munich: Could autonomous vehicles make Europe's roads safer?",
                body: "Waymo is bringing driverless taxis to Munich, its third city outside the US, as data suggests autonomous vehicles are far safer than human drivers.",
                category: "tech",
                tags: ["Waymo","Munich","Could"],
                url: "https://www.euronews.com/next/2026/08/28/waymo-in-munich-could-autonomous-vehicles-make-europes-roads-safer"
            },
            {
                date: "2026-08-27",
                title: "In a swipe at Tesla, Waymo says ‘cameras… aren’t enough’",
                body: "Waymo took multiple swipes at Tesla in a new blog post that outlined why the robotaxi company believes that lidar and HD maps are necessary.",
                category: "tech",
                tags: ["swipe","Tesla","Waymo"],
                url: "https://www.theverge.com/transportation/985503/waymo-tesla-lidar-camera-robotaxi-cybercab-musk"
            },
            {
                date: "2026-08-26",
                title: "Waymo picks Munich for first EU robotaxi service, eyes 2027 launch",
                body: "Waymo plans to launch driverless ride-hailing in Munich by late 2027, making Germany its first European Union market as it expands beyond 11 US cities with paid robotaxi trips.",
                category: "launch",
                tags: ["Waymo","picks","Munich"],
                url: "https://www.cnbctv18.com/auto/waymo-picks-munich-for-first-eu-robotaxi-service-eyes-2027-launch-19977144.htm"
            },
            {
                date: "2026-08-25",
                title: "Waymo robotaxis are headed to Munich",
                body: "Germany's autonomous vehicle regulations have made it a hotspot for autonomous vehicle testing and eventual commercial robotaxi deployment.",
                category: "launch",
                tags: ["Waymo","robotaxis","headed"],
                url: "https://techcrunch.com/2026/08/25/waymo-robotaxis-are-headed-to-munich/"
            },
            {
                date: "2026-08-25",
                title: "Waymo to launch robotaxi in Germany in 2027",
                body: "Waymo has been the biggest robotaxi player in the U.S., and has announced plans to enter the UK, Japan and now Germany.",
                category: "launch",
                tags: ["Waymo","launch","robotaxi"],
                url: "https://www.cnbc.com/2026/08/25/waymo-robotaxi-germany-2027.html"
            },
            {
                date: "2026-08-25",
                title: "Waymo to begin testing autonomous vehicles in Munich",
                body: "Aug 25 (Reuters) - Self-driving ⁠technology company Waymo said on Tuesday it ⁠would begin testing its autonomous vehicles in ‌Munich in the coming weeks, laying the groundwork for a commercial ride-hailing service in Germany that it aims to launch ​toward the end of 2027.",
                category: "launch",
                tags: ["Waymo","begin","testing"],
                url: "https://www.thestar.com.my/tech/tech-news/2026/08/25/waymo-to-begin-testing-autonomous-vehicles-in-munich"
            },
            {
                date: "2026-08-24",
                title: "Robotaxis are real now",
                body: "Robotaxi companies like Waymo and Zoox are running into obstacles in an increasing number of cities as the fight to shape the rules over driverless operations intensifies.",
                category: "tech",
                tags: ["Robotaxis","real","pushback"],
                url: "https://www.theverge.com/transportation/983765/robotaxi-waymo-zoox-tesla-rules-pushback-nhtsa"
            },
            {
                date: "2026-08-23",
                title: "TechCrunch Mobility: The custom chip driving Waymo’s robotaxi ambitions",
                body: "Welcome back to TechCrunch Mobility — your central hub for news and insights on the future of transportation.",
                category: "tech",
                tags: ["TechCrunch","Mobility","custom"],
                url: "https://techcrunch.com/2026/08/23/techcrunch-mobility-the-custom-chip-driving-waymos-robotaxi-ambitions/"
            },
            {
                date: "2026-08-23",
                title: "Tesla gears up to launch Cybercab ‘robotaxi’ with no steering wheel or pedals",
                body: "NEW YORK, Aug 23 — Electric vehicle-maker Tesla is teasing the upcoming debut of its self-driving robotaxi, dubbed “Cybercab,” to compete with the likes of Uber and Waymo.The...",
                category: "launch",
                tags: ["Tesla","gears","launch"],
                url: "https://www.malaymail.com/news/money/2026/08/23/tesla-gears-up-to-launch-cybercab-robotaxi-with-no-steering-wheel-or-pedals/232360"
            },
            {
                date: "2026-08-21",
                title: "Las Vegas is about to become robotaxi city.",
                body: "Nevada’s transportation authority unanimously approved permits for Tesla, Waymo, and Uber, paving the way for up 7,000 robotaxis to flood the streets of Clark County over the next 12 months, TechCrunch reports. Tesla received approval for 5,000 robotaxis — though the company’s reps said they’d be thrilled if they get to 2,500 — while Waymo and Uber were authorized for 1,000 each. Amazon’s Zoox already has a permit for 100 robotaxis in the city. The vote positions Las Vegas as the next major robo",
                category: "regulation",
                tags: ["Vegas","become","robotaxi"],
                url: "https://www.theverge.com/transportation/983197/las-vegas-is-about-to-become-robotaxi-city"
            },
            {
                date: "2026-08-21",
                title: "Waymo doubles spending on lobbying in robotaxi battle with Uber",
                body: "Alphabet-owned company is seeking to persuade US regulators to clear a path for fully autonomous taxi services.",
                category: "regulation",
                tags: ["Waymo","doubles","spending"],
                url: "https://arstechnica.com/cars/2026/08/waymo-doubles-spending-on-lobbying-in-robotaxi-battle-with-uber/"
            },
            {
                date: "2026-08-21",
                title: "Tesla, Waymo, Uber Get Las Vegas Robotaxi Permits; See Their Fleet Size",
                body: "Nevada regulators voted Thursday to approve Las Vegas robotaxi permits for Tesla, Uber and Google's Waymo. They'll join Amazon's Zoox.",
                category: "regulation",
                tags: ["Tesla","Waymo","Uber"],
                url: "https://www.investors.com/news/tesla-waymo-uber-robotaxi-las-vegas-self-driving-cars-tech-stocks/"
            },
            {
                date: "2026-08-20",
                title: "Waymo rolls out custom chip for robotaxis as Alphabet expands AI chip push",
                body: "Alphabet’s Waymo has developed a custom AI chip for its latest robotaxis, aiming to improve autonomous driving performance while reducing its reliance on third-party chipmakers such as Nvidia.",
                category: "expansion",
                tags: ["Waymo","rolls","custom"],
                url: "https://www.moneycontrol.com/news/business/waymo-rolls-out-custom-chip-for-robotaxis-as-alphabet-expands-ai-chip-push-14011754.html"
            },
            {
                date: "2026-08-20",
                title: "Waymo built its own robotaxi chip and published its supplier list",
                body: "Waymo published its robotaxi compute architecture, a custom 5nm chip and its seven suppliers. Nvidia and AMD are still on the list.",
                category: "tech",
                tags: ["Waymo","built","robotaxi"],
                url: "https://thenextweb.com/news/waymo-custom-chip-robotaxi-tsmc-ojai"
            },
            {
                date: "2026-08-19",
                title: "Waymo's cheaper, next-gen robotaxi is now open to all riders in these three cities",
                body: "The next-generation robotaxi, called the Waymo Ojai, is central to the company's push towards mass scale, and eventually, profitability.",
                category: "funding",
                tags: ["Waymos","cheaper","nextgen"],
                url: "https://techcrunch.com/2026/08/19/waymos-cheaper-next-gen-robotaxi-is-now-open-to-all-riders-in-these-three-cities/"
            },
            {
                date: "2026-08-19",
                title: "Waymo robotaxis approved to expand across 18 California counties",
                body: "Waymo received state approval to expand its autonomous ride-hailing service across 18 California counties, paving the way for gradual growth into dozens of new cities.",
                category: "expansion",
                tags: ["Waymo","robotaxis","approved"],
                url: "https://www.vcstar.com/story/news/nation/california/2026/08/19/waymo-robotaxis-approved-to-expand-across-18-california-counties/91370808007/"
            },
            {
                date: "2026-08-17",
                title: "driving cars. Now, Waymo veterans are building autonomous construction equipment.",
                body: "Bedrock Robotics said its excavators equipped with its autonomous AI system are working without human operators on three sites in Texas and Nevada.",
                category: "tech",
                tags: ["driving","cars","Waymo"],
                url: "https://www.newsbreak.com/business-insider-562169/4833754587610-first-came-self-driving-cars-now-waymo-veterans-are-building-autonomous-construction-equipment"
            },
            {
                date: "2026-08-16",
                title: "Projected Robotaxi Growth By Company; I Rate Waymo A Buy (GOOG) (GOOGL)",
                body: "Waymo leads autonomous ride-hailing toward $10B revenue by 2030; Zoox/Uber follow as Tesla lags. Click for more on GOOGL stock.",
                category: "funding",
                tags: ["Projected","Robotaxi","Growth"],
                url: "https://seekingalpha.com/article/4937133-projected-robotaxi-autonomous-ride-hailing-growth-by-company-i-rate-waymo-buy"
            },
            {
                date: "2026-08-16",
                title: "Waymo gets CPUC approval to expand robotaxi service in California",
                body: "Waymo received approval to expand its robotaxi service across the San Francisco Bay Area and Los Angeles while bringing self-driving rides to Sacramento and San Diego.",
                category: "expansion",
                tags: ["Waymo","gets","CPUC"],
                url: "https://www.foxbusiness.com/technology/waymo-gets-regulatory-approval-scale-up-robotaxi-service-across-california-enter-2-new-markets"
            },
            {
                date: "2026-08-14",
                title: "Waymo gets green light for major California robotaxi expansion",
                body: "Waymo has received approval to expand its driverless ride-hailing service across California, including Los Angeles, the Bay Area, Sacramento and San Diego.",
                category: "expansion",
                tags: ["Waymo","gets","green"],
                url: "https://nypost.com/2026/08/14/business/waymo-gets-green-light-for-major-california-robotaxi-expansion/"
            },
            {
                date: "2026-08-14",
                title: "Waymo announces big CA service expansion across Bay Area, Los Angeles and more",
                body: "Waymo announced that the CPUC approved expanding its autonomous vehicle rideshare services across the San Francisco Bay Area, Los Angeles and beyond.",
                category: "expansion",
                tags: ["Waymo","announces","service"],
                url: "https://abc7.com/post/waymo-announces-big-california-service-expansion-bay-area-los-angeles-more/19679378/"
            },
            {
                date: "2026-08-14",
                title: "Waymo is coming to more of California.",
                body: "Waymo has received regulatory approval in the state to “expand” its autonomous ride-hailing service “across the SF Bay Area and LA” and bring it to Sacramento and San Diego, the company said on Friday. The approved expansion covers “most of the state’s population,” Electrek reports.\nThe expansion will be “gradual and guided by our safety framework,” according to Waymo.",
                category: "expansion",
                tags: ["Waymo","coming","California"],
                url: "https://www.theverge.com/transportation/980589/waymo-is-coming-to-more-of-california"
            },
            {
                date: "2026-08-13",
                title: "Tesla: The Moonshot Premium Is Dead As Waymo And China Pull Away",
                body: "Tesla, Inc. is priced for robotaxi and robotics dominance, but Waymo and China lead. Click for this TSLA update and see why I am bearish on the stock.",
                category: "tech",
                tags: ["Tesla","Moonshot","Premium"],
                url: "https://seekingalpha.com/article/4936395-tesla-the-moonshot-premium-is-dead-as-waymo-and-china-pull-away"
            },
            {
                date: "2026-08-13",
                title: "Waymo expands service to these metro Phoenix neighborhoods",
                body: "During the past six years, the autonomous vehicle company has gone through several expansions. The latest will be in the East Valley.",
                category: "expansion",
                tags: ["Waymo","expands","service"],
                url: "https://www.azcentral.com/story/money/business/tech/2026/08/13/waymo-expands-service-to-these-east-valley-neighborhoods/91276638007/"
            },
            {
                date: "2026-08-11",
                title: "VIDEO: Fleets of New Tesla and Waymo Robotaxis Spotted",
                body: "Tesla is testing its two-door Cybercab robotaxi while Waymo is preparing to deploy more purpose-built Ojai robotaxis for its commercial service.",
                category: "launch",
                tags: ["VIDEO","Fleets","Tesla"],
                url: "https://www.businessinsider.com/tesla-waymo-robotaxi-race-cybercab-ojai-production-status-video-2026-8"
            },
            {
                date: "2026-08-07",
                title: "Is Tesla poised to enter the San Diego robotaxi business?",
                body: "Multiple sightings of distinctive gold-colored Tesla prototypes fuel speculation that Tesla may soon compete with Waymo.",
                category: "tech",
                tags: ["Tesla","poised","enter"],
                url: "https://www.sandiegouniontribune.com/2026/08/07/is-tesla-poised-to-enter-the-san-diego-robotaxi-business/"
            },
            {
                date: "2026-08-10",
                title: "A man was killed after being struck by an SUV driver and then thrown into the path of a Waymo.",
                body: "According to local reports, the man was crossing the street outside a crosswalk in Dallas when he was hit by an SUV driver, causing him to be thrown into a driverless Waymo vehicles. On the surface, the crash sounds similar to one that eventually took down Cruise’s robotaxi business. In that instance, the Cruise vehicle failed to immediately pull, dragging the person for 20 feet. In this case, the victim struck the left rear of the Waymo vehicle.\n[Link: Dallas pedestrian dies after being struck ",
                category: "safety",
                tags: ["killed","being","struck"],
                url: "https://www.theverge.com/transportation/977473/a-man-was-killed-after-being-struck-by-an-suv-driver-and-then-thrown-into-the-path-of-a-waymo"
            },
            {
                date: "2026-08-06",
                title: "Waymo CEO says camera-only self-driving systems can’t support fully autonomous driving systems, and after testing multiple robotaxis, I have to agree",
                body: "Waymo co-CEO Dmitri Dolgov laid out reasons why Lidar and radar are required",
                category: "tech",
                tags: ["Waymo","says","cameraonly"],
                url: "https://www.techradar.com/vehicle-tech/hybrid-electric-vehicles/waymo-ceo-says-camera-only-self-driving-systems-cant-support-fully-autonomous-driving-systems-and-after-testing-multiple-robotaxis-i-have-to-agree"
            },
            {
                date: "2026-08-06",
                title: "Gary Black Says Uber, Not Tesla or Waymo, Has the Best Shot at Bringing Robotaxis to the Masses",
                body: "Gary Black backs Uber as the leader in autonomous driving and Robotaxi race as Uber delivers mixed Q2 earnings",
                category: "funding",
                tags: ["Gary","Black","Says"],
                url: "https://www.benzinga.com/markets/tech/26/08/60985118/gary-black-says-uber-not-tesla-or-waymo-has-the-best-shot-at-bringing-robotaxis-to-the-masses"
            },
            {
                date: "2026-08-05",
                title: "Uber doubles down on robotaxi plans",
                body: "Uber Technologies on Wednesday outlined plans to spend more than US$10 billion on robotaxis over the coming years and said Waymo remained an important partner despite reports that the Alphabet unit was considering ending their alliance.",
                category: "partnership",
                tags: ["Uber","doubles","down"],
                url: "https://www.bnnbloomberg.ca/business/company-news/2026/08/05/uber-forecasts-weak-quarterly-profit-doubles-down-on-robotaxi-investment-plans/"
            },
            {
                date: "2026-08-05",
                title: "Uber CEO brushes off reports of a Waymo break-up",
                body: "Uber CEO Dara Khosrowshahi dismissed reports that his company’s partnership with Waymo was fraying, saying the robotaxi deal remains “strong.”",
                category: "partnership",
                tags: ["Uber","brushes","reports"],
                url: "https://www.theverge.com/transportation/975651/uber-ceo-earnings-waymo-partnership"
            },
            {
                date: "2026-08-05",
                title: "Moove raises $250m at a $2.1bn valuation to run robotaxi fleets",
                body: "Moove, once an African car-financing startup, has raised $250m at a $2.1bn valuation to build the fleet infrastructure behind Uber and Waymo’s autonomous cars.",
                category: "funding",
                tags: ["Moove","raises","250m"],
                url: "https://thenextweb.com/news/moove-250m-series-c-2-1bn-autonomous-mobility"
            },
            {
                date: "2026-08-05",
                title: "Philly take note: Waymo robotaxis don't do well in real emergencies",
                body: "The pattern that is emerging is that problems that should have been caught during testing are instead being confronted when the autonomous vehicles have already been deployed.",
                category: "launch",
                tags: ["Philly","take","note"],
                url: "https://www.inquirer.com/opinion/commentary/waymo-robotaxis-philadelphia-performance-realtime-emergencies-20260805.html"
            },
            {
                date: "2026-08-04",
                title: "Uber Earnings Prediction Market Preview: What Will Dara Khosrowshahi Say?",
                body: "Kalshi traders bet on what Uber's earnings call reveals: Delivery Hero at 85%, Waymo at 81%, and the robotaxi program priced at just 59%.",
                category: "funding",
                tags: ["Uber","Earnings","Prediction"],
                url: "https://www.benzinga.com/markets/prediction-markets/26/08/60924809/uber-earnings-prediction-market-preview-what-will-dara-khosrowshahi-say-2"
            },
            {
                date: "2026-08-04",
                title: "Waymo Robotaxi Crash Rate 68% Lower Than Human Drivers, Study Finds",
                body: "ZeroHedge - On a long enough timeline, the survival rate for everyone drops to zero",
                category: "safety",
                tags: ["Waymo","Robotaxi","Crash"],
                url: "https://www.zerohedge.com/technology/waymo-robotaxi-crash-rate-68-lower-human-drivers-study-finds"
            },
            {
                date: "2026-08-04",
                title: "Waymo rift leaves Uber’s robotaxi ambitions on shaky ground",
                body: "The breakdown of Uber Technologies Inc.’s robotaxi partnership with Alphabet Inc.’s Waymo is looming large over the ride-hailing giant’s quarterly results, as investors grow anxious about the stock that has lagged the broader market this year.",
                category: "funding",
                tags: ["Waymo","rift","leaves"],
                url: "https://www.latimes.com/business/story/2026-08-04/waymo-rift-leaves-ubers-robotaxi-ambitions-on-shaky-ground"
            },
            {
                date: "2026-08-02",
                title: "Americans Can’t Buy Chinese EVs. Waymo Is Importing Thousands",
                body: "The U.S. has used tariffs and security rules to keep Chinese cars off dealer lots. Alphabet’s robotaxi company appears to be buying them by the boatload.",
                category: "partnership",
                tags: ["Americans","Cant","Chinese"],
                url: "https://www.forbes.com/sites/alanohnsman/2026/08/02/americans-cant-buy-chinese-evs-waymo-is-importing-thousands/"
            },
            {
                date: "2026-08-01",
                title: "Inside Uber-Waymo rift, there's a battle over AVs in nation's capital",
                body: "Uber and Waymo are increasingly at odds about the autonomous future, including in a labor battle over mass AV deployment in Washington, D.C.",
                category: "launch",
                tags: ["Inside","UberWaymo","rift"],
                url: "https://www.cnbc.com/2026/08/01/uber-waymo-autonomous-vehicle-regulation.html"
            },
            {
                date: "2026-08-01",
                title: "After noise complaints, judge orders Waymo to stop overnight charging in Santa Monica",
                body: "Autonomous vehicle giant disturbs residents' sleep.",
                category: "tech",
                tags: ["noise","complaints","judge"],
                url: "https://arstechnica.com/tech-policy/2026/08/after-noise-complaints-judge-orders-waymo-to-stop-overnight-charging-in-santa-monica/"
            },
            {
                date: "2026-07-31",
                title: "US regulator advances rules for steering wheel-free autonomous cars",
                body: "Federal regulators are allowing robotaxis to operate without steering wheels and potentially brake pedals. Amazon's Zoox vehicles received approval to charge customers for rides in Las Vegas. The National Highway Traffic Safety Administration is updating rules for autonomous vehicle technology. Concerns about safety data and reporting standards for robotaxis remain. The robotaxi industry is rapidly expanding nationwide with companies like Waymo and Tesla.",
                category: "expansion",
                tags: ["regulator","advances","rules"],
                url: "https://economictimes.indiatimes.com/news/international/business/us-regulator-advances-rules-for-steering-wheel-free-autonomous-cars/articleshow/132753366.cms"
            },
            {
                date: "2026-07-30",
                title: "Amazon’s Zoox wins first U.S. approval for paid robotaxis without human controls",
                body: "Along with Zoox, others, such as Tesla and Alphabet’s Waymo, are racing to expand autonomous ride-hailing services in the U.S.",
                category: "expansion",
                tags: ["Amazons","Zoox","wins"],
                url: "https://www.nbcnews.com/tech/tech-news/amazons-zoox-wins-first-us-approval-paid-robotaxis-human-controls-rcna590106"
            },
            {
                date: "2026-07-30",
                title: "Some robotaxis approved to operate without steering wheels and losing the brake pedal could be next",
                body: "Federal regulators are clearing the way for robotaxis to operate without steering wheels or eventually even brake pedals. Amazon's fully autonomous Zoox vehicles got approval Thursday to begin charging customers for rides in the specially designed cars that feature four inward-facing seats once they secure state and local approval. Zoox has already been offering free rides in Las Vegas and San Francisco since last fall. The National Highway Traffic Safety Administration proposed a rule last mont",
                category: "partnership",
                tags: ["Some","robotaxis","approved"],
                url: "https://www.ajc.com/news/2026/07/some-robotaxis-approved-to-operate-without-steering-wheels-and-losing-the-brake-pedal-could-be-next/"
            },
            {
                date: "2026-07-29",
                title: "Waymo wants your next robotaxi ride to feel less like a taxi and more like your living room",
                body: "Waymo has unveiled its Ojai in-car experience, adding Google Gemini, adaptive multi-screen controls and a redesigned interface to make future robotaxi rides more personal.",
                category: "partnership",
                tags: ["Waymo","wants","your"],
                url: "https://www.digitaltrends.com/cars/waymo-wants-your-next-robotaxi-ride-to-feel-less-like-a-taxi-and-more-like-your-living-room/"
            },
            {
                date: "2026-07-29",
                title: "Waymo Santa Monica charging stations ordered closed overnight",
                body: "A judge ordered Waymo to stop overnight use of Santa Monica charging stations following complaints that the autonomous vehicle company’s round-the-clock operation is besieging nearby residents with noise, light and traffic.",
                category: "tech",
                tags: ["Waymo","Santa","Monica"],
                url: "https://www.latimes.com/california/story/2026-07-29/waymo-santa-monica-charging-stations-ordered-closed-overnight-for-now"
            },
            {
                date: "2026-07-29",
                title: "Sacramento Waymo rollout expected next month as city prepares for driverless vehicles",
                body: "The expected rollout comes amid new attention on federal oversight of autonomous vehicles and how first responders navigate around them during emergencies.",
                category: "tech",
                tags: ["Sacramento","Waymo","rollout"],
                url: "https://www.cbsnews.com/sacramento/news/when-will-waymo-start-in-sacramento/"
            },
            {
                date: "2026-07-29",
                title: "Yet another Robotaxi test is underway in London",
                body: "Several firms, including Uber using Wayve robotaxis and separately Waymo, want to carry passengers from as soon as this year",
                category: "tech",
                tags: ["another","Robotaxi","test"],
                url: "https://www.mylondon.news/news/transport/yet-another-robotaxi-test-underway-34369429"
            },
            {
                date: "2026-07-29",
                title: "Waymo faces fresh scrutiny for blocking emergency responders",
                body: "Waymo and other robotaxi operators face growing regulatory pressure over failures in autonomous vehicle interactions with emergency responders.",
                category: "regulation",
                tags: ["Waymo","faces","fresh"],
                url: "https://www.newsbytesapp.com/news/auto/waymo-other-robotaxi-firms-face-scrutiny-over-emergency-responder-interactions/story"
            },
            {
                date: "2026-07-28",
                title: "Waymo, robotaxi operators face fresh scrutiny over emergency response failures",
                body: "Rep. Kevin Mullin (D-California ) has proposed bill would direct federal regulators to establish minimum national safety standards for autonomous vehicle operators — action that follows a series of incidents in which robotaxis blocked fire trucks and impeded emergency responders.",
                category: "safety",
                tags: ["Waymo","robotaxi","operators"],
                url: "https://techcrunch.com/2026/07/28/waymo-robotaxi-operators-face-fresh-scrutiny-over-emergency-response-failures/"
            },
            {
                date: "2026-07-28",
                title: "Waymo robotaxis crashed 68% less often than human drivers in independent safety study",
                body: "Over roughly 50 million autonomous miles, Waymo recorded 1.28 crashes per million miles traveled, compared with 4.06 for human drivers. That works out to a 68% lower...",
                category: "safety",
                tags: ["Waymo","robotaxis","crashed"],
                url: "https://www.techspot.com/news/113263-waymo-robotaxis-crashed-68-less-often-than-human.html"
            },
            {
                date: "2026-07-28",
                title: "Lyft and Baidu’s robotaxis hit the streets of London.",
                body: "The vehicles will operate with safety drivers, but are built for fully driverless operations, the companies say. After the UK opened the door for autonomous ridehail vehicles, several companies have indicated they intend to launch in London, including Uber, Wayve, and Waymo. Lyft and Baidu’s vehicles will stick to the neighborhood of Brent for their initial testing.\n[Image: https://platform.theverge.com/wp-content/uploads/sites/2/2026/07/Freenow-by-Lyft-x-Baidu-Apollo-Go.jpg?quality=90&strip=all",
                category: "launch",
                tags: ["Lyft","Baidus","robotaxis"],
                url: "https://www.theverge.com/transportation/970727/lyft-and-baidus-robotaxis-hit-the-streets-of-london"
            },
            {
                date: "2026-07-27",
                title: "Waymo’s driverless cars keep getting parking tickets in Austin, and humans aren’t the only ones complaining",
                body: "Waymo’s Austin robotaxis have received 83 parking citations worth $9,325, exposing how repeated curbside mistakes can become a larger operational problem when they spread across an autonomous fleet.",
                category: "tech",
                tags: ["Waymos","driverless","cars"],
                url: "https://www.digitaltrends.com/cars/waymos-driverless-cars-keep-getting-parking-tickets-in-austin-and-humans-arent-the-only-ones-complaining/"
            },
            {
                date: "2026-07-26",
                title: "Google’s Waymo signals end to Uber deal as companies clash over safety, dirty cars",
                body: "Tech News News: Google's sister company and autonomous vehicle unit, Waymo, is reportedly exploring options to exit its partnership with Uber, signaling a deepening r.",
                category: "partnership",
                tags: ["Googles","Waymo","signals"],
                url: "https://timesofindia.indiatimes.com/technology/tech-news/googles-waymo-signals-end-to-uber-deal-as-companies-clash-over-safety-dirty-cars/articleshow/132639448.cms"
            },
            {
                date: "2026-07-25",
                title: "Waymo to end Uber exclusivity in Austin and Atlanta, launching its own app in January 2028",
                body: "Waymo will launch its own app in Austin and Atlanta in January 2028, ending exclusivity with Uber and freeing both to pursue competing robotaxi strategies",
                category: "launch",
                tags: ["Waymo","Uber","exclusivity"],
                url: "https://thenextweb.com/news/waymo-uber-exclusivity-ends-austin-atlanta-robotaxi"
            },
            {
                date: "2026-07-25",
                title: "Waymo, Uber partnership on the rocks amid operational clashes",
                body: "Waymo is reportedly seeking to exit its collaboration with Uber, planning to launch its own robotaxi service in Austin and Atlanta by January 2028.",
                category: "partnership",
                tags: ["Waymo","Uber","partnership"],
                url: "https://www.newsbytesapp.com/news/auto/waymo-considers-ending-uber-partnership/story"
            },
            {
                date: "2026-07-24",
                title: "Waymo explores ending Uber partnership, Financial Times reports",
                body: "Alphabet's robotaxi firm Waymo is considering ending its partnership with Uber due to a ​souring relationship between the companies, the Financial ‌Times reported on Friday, citing people familiar with the matter.",
                category: "partnership",
                tags: ["Waymo","explores","ending"],
                url: "https://www.reuters.com/business/waymo-explores-ending-uber-partnership-financial-times-reports-2026-07-24/"
            },
            {
                date: "2026-07-18",
                title: "San Francisco Power Outage Sparks Confusion After System Wrongly Warns of Mass Blackout",
                body: "A power outage hit about 9,400 PG&E customers in San Francisco Saturday morning, but a system glitch mistakenly alerted roughly 120,000 customers that they had lost power. The outage also forced Waymo to pause its robotaxi service after traffic signals went dark. , US Buzz, Times Now",
                category: "partnership",
                tags: ["Francisco","Power","Outage"],
                url: "https://www.timesnownews.com/world/us/us-buzz/san-francisco-power-outage-sparks-confusion-after-system-wrongly-warns-of-mass-blackout-article-155131252"
            },
            {
                date: "2026-07-17",
                title: "San Francisco Mayor Calls for Stricter Robotaxi Rules After Waymo Traffic Chaos: Report",
                body: "SF Mayor demands stricter framework for AVs following incidents and disruptions caused by Waymo robotaxis on Fourth of July.",
                category: "safety",
                tags: ["Francisco","Mayor","Calls"],
                url: "https://www.benzinga.com/markets/tech/26/07/60517671/san-francisco-mayor-calls-for-stricter-robotaxi-rules-after-waymo-traffic-chaos-report"
            },
            {
                date: "2026-07-16",
                title: "San Francisco mayor pushes for tougher rules after the Waymo traffic fiasco",
                body: "In the wake of a massive hours-long gridlock event, San Francisco mayor Daniel Lurie has told state regulators it's time to put more requirements on robotaxi operators like Waymo.",
                category: "regulation",
                tags: ["Francisco","mayor","pushes"],
                url: "https://techcrunch.com/2026/07/16/san-francisco-mayor-pushes-for-tougher-rules-after-the-waymo-traffic-fiasco/"
            },
            {
                date: "2026-07-14",
                title: "Waymo's July 4 chaos in San Francisco raises new questions about how robotaxis can work at scale",
                body: "After its vehicles stalled and worsened gridlock near the fireworks celebration, city officials say they still lack the tools and data needed to manage autonomous fleets during major events.",
                category: "funding",
                tags: ["Waymos","July","chaos"],
                url: "https://www.fastcompany.com/91572671/waymo-july-4-chaos-san-francisco"
            },
            {
                date: "2026-07-15",
                title: "Robotaxi passengers are falling asleep, spilling food, and even giving birth during their rides.",
                body: "Bloomberg has the details on some of the gnarlier aspects of a driverless car service, including finding blood, puke, and fecal matter in the vehicles. Emergency responders have received almost 100 calls about passengers falling asleep in their Waymos, and then failing to wake up at their destination. This story reminds me of one I helped report nearly six years ago about Waymo contractors discovering hypodermic needles in the cars. The more things change…\n[Link: Robotaxi Riders Are Falling Asle",
                category: "tech",
                tags: ["Robotaxi","passengers","falling"],
                url: "https://www.theverge.com/transportation/966108/robotaxi-passengers-are-falling-asleep-spilling-food-and-even-giving-birth-during-their-rides"
            },
            {
                date: "2026-07-13",
                title: "Waymo runs into an obstacle in DC: Uber.",
                body: "Waymo is lobbying for a bill that would legalize robotaxis in the District of Columbia. Uber opposes the bill, arguing it would displace human drivers. The bill was up for debate during a marathon hearing today (I just checked; it’s still going), but don’t expect a vote any time soon. As TechCrunch notes, the bill is exposing fractures in the Waymo-Uber relationship that could deepen as more big cities confront similar debates.\n[Link: Uber’s robotaxi lobbying effort puts it on a collision course",
                category: "tech",
                tags: ["Waymo","runs","obstacle"],
                url: "https://www.theverge.com/transportation/964934/waymo-runs-into-an-obstacle-in-dc-uber"
            },
            {
                date: "2026-07-13",
                title: "Tesla Robotaxi Miami launch comes with limits",
                body: "Tesla robotaxi service launches in Miami with a limited service area covering parts of West Miami, Doral and Sweetwater, competing with Waymo and Zoox.",
                category: "launch",
                tags: ["Tesla","Robotaxi","Miami"],
                url: "https://www.foxnews.com/tech/tesla-robotaxi-miami-launch-comes-limits"
            },
            {
                date: "2026-07-13",
                title: "Waymo will fake mechanical problems if they catch you doing dumb stuff.",
                body: "Two teenagers who were drinking alcohol and shooting a toy gun out the window of their Waymo were arrested last week after being tricked by a remote operator into thinking the vehicle had mechanical problems. Until recently, the debate around Waymo’s remote operators has mostly centered on where they are located, here in the US or overseas? Now we also have to contend with duplicitous remote operators snitching you out to the cops. (But really, don’t shoot water pellets out of your robotaxi. Tha",
                category: "tech",
                tags: ["Waymo","fake","mechanical"],
                url: "https://www.theverge.com/transportation/964647/waymo-will-fake-mechanical-problems-if-they-catch-you-doing-dumb-stuff"
            },
            {
                date: "2026-07-12",
                title: "Denver commuters remain split on Waymo",
                body: "The autonomous, AI-powered vehicle service announced on July 8 that driverless rides will begin “in a matter of weeks\" on a limited scale.",
                category: "launch",
                tags: ["Denver","commuters","remain"],
                url: "https://www.westword.com/opinion/denver-commuters-split-waymo-cars-debut-40909390/"
            },
            {
                date: "2026-07-09",
                title: "Waymo is starting robotaxi service in San Diego",
                body: "The autonomous ride hailing company Waymo is expanding its services to four new cities including San Diego.",
                category: "launch",
                tags: ["Waymo","starting","robotaxi"],
                url: "https://www.latimes.com/business/story/2026-07-09/waymo-is-expanding-robotaxi-service-to-san-diego"
            },
            {
                date: "2026-07-09",
                title: "A Waymo called the cops on two joyriding teens",
                body: "A Waymo robotaxi called police on two teens drinking and shooting toy guns, as the company fights a California holdup over who can ride its cars.",
                category: "tech",
                tags: ["Waymo","called","cops"],
                url: "https://thenextweb.com/news/waymo-calls-police-teens-drinking-orbeez-san-mateo"
            },
            {
                date: "2026-07-09",
                title: "Two teenagers used a Waymo robotaxi for a prank in California, then the self-driving car pulled over and waited for police",
                body: "Tech News News: A Waymo robotaxi in California became part of a police response after two teenagers allegedly used the self-driving vehicle while drinking alcohol and.",
                category: "tech",
                tags: ["teenagers","used","Waymo"],
                url: "https://timesofindia.indiatimes.com/technology/tech-news/two-teenagers-used-a-waymo-robotaxi-for-a-prank-in-california-then-the-self-driving-car-pulled-over-and-waited-for-police/articleshow/132290370.cms"
            },
            {
                date: "2026-07-08",
                title: "Waymo Will Soon Go Fully Autonomous In Four More Cities",
                body: "Waymo will ditch human supervisors in San Diego, Las Vegas, Tampa and Denver.",
                category: "tech",
                tags: ["Waymo","Soon","Fully"],
                url: "https://www.engadget.com/2210677/waymo-will-soon-go-fully-autonomous-in-four-more-cities/"
            },
            {
                date: "2026-07-08",
                title: "Waymo to roll out driverless vehicles in 4 new US cities ahead of public launch; key details here",
                body: "Waymo driverless vehicles are expanding to Denver, Las Vegas, San Diego and Tampa as the robotaxi company prepares for a wider public rollout later this year.",
                category: "launch",
                tags: ["Waymo","roll","driverless"],
                url: "https://www.hindustantimes.com/world-news/us-news/waymo-to-roll-out-driverless-vehicles-in-4-new-us-cities-ahead-of-public-launch-101783522848883.html"
            },
            {
                date: "2026-07-08",
                title: "Two teens learn the hard way not to do toy gun drivebys from a Waymo",
                body: "The robotaxi stopped, called 911, and waited for the San Mateo Police to show up.",
                category: "tech",
                tags: ["teens","learn","hard"],
                url: "https://arstechnica.com/cars/2026/07/two-teens-learn-the-hard-way-not-to-do-toy-gun-drivebys-from-a-waymo/"
            },
            {
                date: "2026-07-05",
                title: "Waymo drives through exploding fireworks in San Francisco",
                body: "A Fourth of July robotaxi ride in San Francisco turned terrifying after a Waymo vehicle appeared to drive directly through an exploding firework while its passengers watched in horror.",
                category: "tech",
                tags: ["Waymo","drives","through"],
                url: "https://nypost.com/2026/07/05/us-news/waymo-drives-through-exploding-fireworks-in-san-francisco/"
            },
            {
                date: "2026-07-05",
                title: "'I'm one of the first to use a space",
                body: "EXCLUSIVE: Alex Mitchell says his experience in the controversial Waymo robotaxi surprised him - but is the UK ready for the autonomous cars ahead of a rumoured September arrival?",
                category: "tech",
                tags: ["first","space"],
                url: "https://www.mirror.co.uk/news/uk-news/waymo-london-taxi-uber-travel-37378184"
            },
            {
                date: "2026-07-03",
                title: "Tesla (TSLA) Launches Robotaxi Battle with Google’s Waymo in Florida",
                body: "Electric vehicle giant Tesla (TSLA) has finally expanded its robotaxi service beyond Texas and California. On Friday, the company announced that...",
                category: "launch",
                tags: ["Tesla","TSLA","Launches"],
                url: "https://markets.businessinsider.com/news/stocks/tesla-tsla-launches-robotaxi-battle-with-google-s-waymo-in-florida-1036297712"
            },
            {
                date: "2026-06-30",
                title: "Uber, Waymo end robotaxi partnership in Phoenix",
                body: "Under ‌the ⁠partnership struck ⁠in 2023, Uber had integrated Waymo's autonomous ​vehicles into its ride-hailing and food delivery platforms.",
                category: "partnership",
                tags: ["Uber","Waymo","robotaxi"],
                url: "https://economictimes.indiatimes.com/tech/technology/uber-waymo-end-robotaxi-partnership-in-phoenix/articleshow/132091438.cms"
            },
            {
                date: "2026-06-30",
                title: "Tesla's Robotaxi Math Doesn't Work With Human Safety Drivers, Gary Black Says",
                body: "Gary Black says Tesla Robotaxis with human safety drivers cost more than rivals Alphabet-backed Waymo, Baidu's Apollo Go, and Amazon's Zoox.",
                category: "safety",
                tags: ["Teslas","Robotaxi","Math"],
                url: "https://www.benzinga.com/markets/tech/26/06/60178839/teslas-robotaxi-math-doesnt-work-with-human-safety-drivers-gary-black-says"
            },
            {
                date: "2026-06-30",
                title: "Uber, Waymo end robotaxi partnership in Phoenix",
                body: "June ⁠29 (Reuters) - Uber and Alphabet's Waymo have ⁠ended their self-driving partnership in Phoenix, Arizona, ‌as the ride-hailing giant prepares to launch a new autonomous vehicle collaboration in the city.",
                category: "partnership",
                tags: ["Uber","Waymo","robotaxi"],
                url: "https://www.thestar.com.my/tech/tech-news/2026/06/30/uber-waymo-end-robotaxi-partnership-in-phoenix-"
            },
            {
                date: "2026-06-28",
                title: "Editorial: Illinois and Chicago should move fast on Waymo approval",
                body: "Waymo wants to come to Chicago. Given how many lives these autonomous robotaxis would save, the city should smooth its way.",
                category: "regulation",
                tags: ["Editorial","Illinois","Chicago"],
                url: "https://www.chicagotribune.com/2026/06/28/editorial-illinois-and-chicago-should-move-fast-on-waymo-approval/"
            },
            {
                date: "2026-06-28",
                title: "Inside the race to bring driverless taxis to Australia",
                body: "Waymo leads the pack but Tesla is also pushing to go ‘autonomous at scale’, new documents reveal. ‘High-level’ approaches are a long way from a trial, though.",
                category: "tech",
                tags: ["Inside","race","bring"],
                url: "https://www.afr.com/politics/inside-the-race-to-bring-driverless-taxis-to-australia-20260625-p609yr"
            },
            {
                date: "2026-06-26",
                title: "Fox News AI Newsletter: Waymo's robotaxi recall",
                body: "Waymo recalls robotaxis and the United States Senate debates artificial intelligence in classrooms in this Fox News AI Newsletter roundup.",
                category: "safety",
                tags: ["News","Newsletter","Waymos"],
                url: "https://www.foxnews.com/tech/ai-newsletter-waymos-robotaxi-recall"
            },
            {
                date: "2026-06-25",
                title: "Waymo opens it up to everyone in Nashville.",
                body: "The Alphabet-owned company was previously only giving rides to people on its interest list. Now it will be open to anyone who downloads the Waymo app. The robotaxi operator says its also testing out rides to Nashville International Airport, and hopes to begin offering service soon. And coming later this year, Waymo will be an option in the Lyft app in Nashville.\n[Link: Now everyone can ride in Nashville | https://waymo.com/blog/shorts/nashville-june2026/ | Waymo]",
                category: "launch",
                tags: ["Waymo","opens","everyone"],
                url: "https://www.theverge.com/transportation/957194/waymo-opens-it-up-to-everyone-in-nashville"
            },
            {
                date: "2026-06-25",
                title: "Watch as furious London private hire drivers told to pipe down in rowdy City Hall robotaxi meeting",
                body: "The London Assembly's Transport Committee heard from Waymo and Wayve who talked up safety while being heckled",
                category: "safety",
                tags: ["Watch","furious","London"],
                url: "https://www.mylondon.news/news/transport/london-robotaxis-private-hire-drivers-34182177"
            },
            {
                date: "2026-06-25",
                title: "US Moves to Drop Brake Pedal Rule for Driverless Vehicles, Easing Robotaxi Path",
                body: "The US Department of Transportation is moving to scrap requirements for brake pedals in driverless vehicles, a step that could clear the way for companies including Waymo and Tesla Inc. to put more robotaxis on American roads.",
                category: "tech",
                tags: ["Moves","Drop","Brake"],
                url: "https://www.bloomberg.com/news/articles/2026-06-25/us-set-to-end-brake-pedal-requirement-for-driverless-vehicles"
            },
            {
                date: "2026-06-22",
                title: "Alphabet-Owned Waymo Crushes Tesla (TSLA) in Autonomous Car Race, Says Ross Gerber",
                body: "Ross Gerber, co-founder, President, and CEO of Gerber Kawasaki, a wealth management firm, has strongly supported Waymo, the self-driving taxi se...",
                category: "tech",
                tags: ["AlphabetOwned","Waymo","Crushes"],
                url: "https://markets.businessinsider.com/news/stocks/alphabet-owned-waymo-crushes-tesla-tsla-in-autonomous-car-race-says-ross-gerber-1036267073"
            },
            {
                date: "2026-06-21",
                title: "Waymo recalls entire Robotaxi fleet after cars repeatedly enter active construction zones",
                body: "Waymo has voluntarily recalled 3,871 vehicles after 13 documented incidents of driverless cars entering active freeway construction zones at speed. The recall addresses a software defect in the 5th-generation Automated Driving System that fails to recognize construction zone barriers. Incidents occurred in Phoenix, Arizona and San Francisco, California between April and May 2026. No collisions […]",
                category: "safety",
                tags: ["Waymo","recalls","entire"],
                url: "https://www.naturalnews.com/2026-06-21-waymo-recalls-robotaxi-fleet-cars-enter-construction-zones.html"
            },
            {
                date: "2026-06-20",
                title: "Google's Waymo Recalls 4,000 Robotaxis After Incidents of Driving into Construction Zones at High Speeds",
                body: "Self-driving vehicle company Waymo has issued a recall affecting 3,871 autonomous robotaxis after a software defect caused vehicles to enter active highway construction zones at high speeds.",
                category: "safety",
                tags: ["Googles","Waymo","Recalls"],
                url: "https://www.breitbart.com/politics/2026/06/20/googles-waymo-recalls-4000-robotaxis-after-incidents-of-driving-into-construction-zones-at-high-speeds/"
            },
            {
                date: "2026-06-20",
                title: "Google's Waymo Recalls 4,000 Robotaxis After Incidents of Driving into Construction Zones at High Speeds",
                body: "Self-driving vehicle company Waymo has issued a recall affecting 3,871 autonomous robotaxis after a software defect caused vehicles to enter active highway construction zones at high speeds.",
                category: "safety",
                tags: ["Googles","Waymo","Recalls"],
                url: "https://www.breitbart.com/tech/2026/06/20/googles-waymo-recalls-4000-robotaxis-after-incidents-of-driving-into-construction-zones-at-high-speeds/"
            },
            {
                date: "2026-06-19",
                title: "Waymo recalls nearly 4,000 robotaxis after construction zone incidents",
                body: "Waymo, the subsidiary of Google parent Alphabet and US robotaxi leader, has recalled nearly 4,000 of its driverless cars after several incidents in which its robotaxis entered closed-off highway construction zones.",
                category: "safety",
                tags: ["Waymo","recalls","nearly"],
                url: "https://www.thestar.com.my/tech/tech-news/2026/06/19/waymo-recalls-nearly-4000-robotaxis-after-construction-zone-incidents"
            },
            {
                date: "2026-06-18",
                title: "Waymo recalls nearly 4,000 robotaxis after cars enter freeway work zones",
                body: "Waymo has paused freeway robotaxi operations and recalled nearly 4,000 vehicles after more than a dozen incidents involving autonomous cars entering closed",
                category: "safety",
                tags: ["Waymo","recalls","nearly"],
                url: "https://www.newsbreak.com/fox-business-1600402/4719153776250-waymo-recalls-nearly-4-000-robotaxis-after-cars-enter-freeway-work-zones"
            },
            {
                date: "2026-06-18",
                title: "Waymo Issues Another Recall, This Time Over Highway Construction Zones",
                body: "The robotaxi company issues a recall on 3,871 vehicles that could make incorrect decisions while driving in highway construction zones.",
                category: "safety",
                tags: ["Waymo","Issues","Another"],
                url: "https://www.cnet.com/roadshow/news/waymo-recall-highway-construction-zones/"
            },
            {
                date: "2026-06-18",
                title: "Waymo recalls robotaxi fleet after construction-zone freeway incidents",
                body: "Waymo recalls nearly 4,000 robotaxis after vehicles entered closed freeway construction zones, prompting a software update and freeway-service pause.",
                category: "safety",
                tags: ["Waymo","recalls","robotaxi"],
                url: "https://www.foxbusiness.com/lifestyle/waymo-recalls-nearly-4000-robotaxis-after-cars-enter-freeway-work-zones"
            },
            {
                date: "2026-06-18",
                title: "Waymo recalls nearly 4,000 robotaxis after construction zone incidents",
                body: "Waymo, a leading robotaxi company, has recalled almost 4,000 driverless cars. This action follows incidents where vehicles entered highway construction zones. The company is developing a software fix. This is Waymo's sixth recall. The robotaxis continue to operate on other roads. Waymo plans global expansion despite these challenges.",
                category: "safety",
                tags: ["Waymo","recalls","nearly"],
                url: "https://economictimes.indiatimes.com/tech/technology/waymo-recalls-nearly-4000-robotaxis-after-construction-zone-incidents/articleshow/131837001.cms"
            },
            {
                date: "2026-06-12",
                title: "Waymo Is Charging $29.99 A Month For Faster Robotaxi Pickups",
                body: "Waymo introduces new subscription tier for Robotaxi service, offering quicker pickups, early access to new markets, and other perks.",
                category: "expansion",
                tags: ["Waymo","Charging","2999"],
                url: "https://www.benzinga.com/markets/tech/26/06/53159659/waymo-is-charging-29-99-a-month-for-faster-robotaxi-pickups-heres-what-subscribers-get"
            },
            {
                date: "2026-06-11",
                title: "Waymo launches a $29.99/month subscription for its most frequent robotaxi riders",
                body: "Waymo Premier gives power users priority matching, free cancellations, and 10% loyalty credits. It's invite-only in SF, LA, and Phoenix to start.",
                category: "launch",
                tags: ["Waymo","launches","2999month"],
                url: "https://thenextweb.com/news/waymo-premier-subscription-29-99-robotaxi"
            },
            {
                date: "2026-06-11",
                title: "Alphabet's Waymo Launches $30 Invite-Only Monthly Membership Program",
                body: "Alphabet's robotaxi unit Waymo is launching an invite-only membership program that promises priority bookings and other perks for $30 per month, the company said Thursday.\nThe program, called...",
                category: "launch",
                tags: ["Alphabets","Waymo","Launches"],
                url: "https://www.marketscreener.com/news/alphabet-s-waymo-launches-30-invite-only-monthly-membership-program-ce7f5cd8dd8dfe25"
            },
            {
                date: "2026-06-11",
                title: "Waymo Debuts $30 Invite-Only Membership With Cash Back, Faster Pickups",
                body: "Waymo, Alphabet Inc.’s robotaxi unit, is introducing a $30 monthly membership program that promises faster pickup times and credits toward future rides, among other perks aimed at its most frequent users.",
                category: "tech",
                tags: ["Waymo","Debuts","InviteOnly"],
                url: "https://www.bloomberg.com/news/articles/2026-06-11/waymo-debuts-invite-only-30-monthly-membership-with-cash-back-faster-pickups"
            },
            {
                date: "2026-06-09",
                title: "The Apple Car Is Dead, and Waymo Just Bought Its Gravesite",
                body: "The robotaxi company paid $220 million for the former proving ground where Apple tested its now dead self-driving car project.",
                category: "funding",
                tags: ["Apple","Dead","Waymo"],
                url: "https://gizmodo.com/the-apple-car-is-dead-and-waymo-just-bought-its-gravesite-2000769695"
            },
            {
                date: "2026-06-09",
                title: "A thief used a Waymo as a getaway car. Six months later, police still have no suspect",
                body: "In January, a burglar used a Waymo robotaxi as a getaway vehicle after breaking into a Hot 8 Yoga studio in the Marina District. The theft itself...",
                category: "tech",
                tags: ["thief","used","Waymo"],
                url: "https://www.techspot.com/news/112689-thief-used-waymo-getaway-car-six-months-later.html"
            },
            {
                date: "2026-06-08",
                title: "Uber, Wayve and Waymo are headed towards a robotaxi showdown in London",
                body: "Uber customers in the UK can now join an interest list to increase their chances of being matched with a Wayve robotaxi.",
                category: "tech",
                tags: ["Uber","Wayve","Waymo"],
                url: "https://techcrunch.com/2026/06/08/uber-wayve-and-waymo-are-headed-towards-a-robotaxi-showdown-in-london/"
            },
            {
                date: "2026-06-06",
                title: "How do you teach a robotaxi to drive in London? Waymo explains",
                body: "The robotaxi giant has been testing in London since last autumn - their introduction has not been without controversy",
                category: "tech",
                tags: ["teach","robotaxi","drive"],
                url: "https://www.mylondon.news/news/transport/how-you-teach-robotaxi-drive-34055017"
            },
            {
                date: "2026-06-05",
                title: "Waymo’s Old EV Batteries Will Now Help Support the Power Grid in California and Texas",
                body: "The robotaxi company has partnered with B2U Storage Solutions to repurpose its retired batteries.",
                category: "partnership",
                tags: ["Waymos","Batteries","Help"],
                url: "https://gizmodo.com/waymos-old-ev-batteries-will-now-help-support-the-power-grid-in-california-and-texas-2000767768"
            },
            {
                date: "2026-06-04",
                title: "Waymo blocks Dallas road as first responders rush to explosion",
                body: "Newly released body camera video shows a Dallas County deputy constable forced to manually drive an empty autonomous Waymo vehicle that was blocking emergency crews following a fatal natural gas apartment explosion.",
                category: "tech",
                tags: ["Waymo","blocks","Dallas"],
                url: "https://www.fox4news.com/news/waymo-blocks-dallas-first-responders-after-explosion"
            },
            {
                date: "2026-06-04",
                title: "Waymo turns old robotaxi batteries into solar power storage systems",
                body: "Waymo will repurpose retired robotaxi batteries for solar energy storage, helping strengthen power grids in California and Texas.",
                category: "tech",
                tags: ["Waymo","turns","robotaxi"],
                url: "https://interestingengineering.com/energy/waymo-robotaxi-batteries-solar-storage"
            },
            {
                date: "2026-06-04",
                title: "Police Have Yet To Catch A Thief Who Used A Waymo To Steal Yoga Clothes",
                body: "Believe it or not, this is not the first robotaxi-assisted theft.",
                category: "tech",
                tags: ["Police","Catch","Thief"],
                url: "https://www.engadget.com/2187705/police-have-yet-to-catch-a-thief-who-used-a-waymo-to-steal-yoga-clothes/"
            },
            {
                date: "2026-06-04",
                title: "SF yoga studio break-in used Waymo; suspect not identified",
                body: "San Francisco police probe a rare case of a burglary suspect using a Waymo robotaxi as a getaway car, but privacy limits leave the case unsolved.",
                category: "tech",
                tags: ["yoga","studio","breakin"],
                url: "https://www.vcstar.com/story/news/nation/california/2026/06/04/sf-waymo-burglary-unsolved-yoga-studio-breakin/90406059007/"
            },
            {
                date: "2026-06-02",
                title: "How do you teach a robotaxi London? Waymo explains",
                body: "Alphabet-owned Waymo says everything from pub crowds to emergency services forms part of the preparation for its planned London launch",
                category: "launch",
                tags: ["teach","robotaxi","London"],
                url: "https://www.cityam.com/how-do-you-teach-a-robotaxi-london-waymo-explains/"
            },
            {
                date: "2026-06-02",
                title: "Would you ride in Waymo's new Ojai robotaxi?",
                body: "Waymo's new Ojai robotaxi features a spacious cabin with extra legroom, adaptive screens and accessibility features. Free rides launch soon in select cities.",
                category: "partnership",
                tags: ["Would","ride","Waymos"],
                url: "https://www.foxnews.com/tech/would-you-ride-waymo-new-ojai-robotaxi"
            },
            {
                date: "2026-06-01",
                title: "Illinois rideshare drivers win union rights as Waymo plan on hold",
                body: "The Illinois General Assembly approved legislation that could soon allow Uber and Lyft drivers to collectively bargain with the companies, while lawmakers couldn't OK another bill that would have authorized autonomous vehicle pilot programs in the state.",
                category: "regulation",
                tags: ["Illinois","rideshare","drivers"],
                url: "https://www.chicagotribune.com/2026/06/01/illinois-rideshare-unionization-waymo-legislation/"
            },
            {
                date: "2026-06-01",
                title: "Waymo driverless cars are the future, like it or not",
                body: "For many of you, the driverless future can't come fast enough. For others, it feels far too soon. Here's what readers said about autonomous vehicles.",
                category: "tech",
                tags: ["Waymo","driverless","cars"],
                url: "https://www.usatoday.com/story/opinion/voices/2026/06/01/waymo-future-rideshare-uber-lyft/90280956007/"
            },
            {
                date: "2026-05-31",
                title: "Waymo Suspends Freeway Service After Robotaxi Speeds Through Construction Lane With Riders Inside",
                body: "A Waymo robotaxi carrying passengers reportedly sped through a construction zone and failed to stop immediately, prompting safety concerns",
                category: "safety",
                tags: ["Waymo","Suspends","Freeway"],
                url: "https://www.firstpost.com/auto/waymo-suspends-freeway-service-after-robotaxi-speeds-through-construction-lane-with-riders-inside-14017235.html"
            },
            {
                date: "2026-05-31",
                title: "Meet the Waymo Ojai: A robotaxi minivan that could be a gamechanger",
                body: "Waymo rolls out Ojai electric robotaxi with 6th-gen self-driving tech—roomier, cheaper, better in rain/snow.",
                category: "tech",
                tags: ["Meet","Waymo","Ojai"],
                url: "https://seekingalpha.com/news/4598470-meet-the-waymo-ojai-a-robotaxi-minivan-that-could-be-a-gamechanger"
            },
            {
                date: "2026-05-29",
                title: "Tesla reveals its Texas robotaxi fleet is dwarfed by Waymo’s",
                body: "Tesla Inc. has just 42 vehicles operating as robotaxis in Texas almost a year after Elon Musk launched the service, a small fraction of the fleet commanded by rival Waymo.",
                category: "launch",
                tags: ["Tesla","reveals","Texas"],
                url: "https://www.ocregister.com/2026/05/29/tesla-reveals-its-texas-robotaxi-fleet-is-dwarfed-by-waymos/"
            },
            {
                date: "2026-05-29",
                title: "Waymo to deploy robotaxi built with Zeekr to expand public rides",
                body: "Alphabet Inc.’s Waymo unit will deploy a new autonomous vehicle designed specifically for robotaxi use, offering public rides in California and Arizona without human supervision.",
                category: "partnership",
                tags: ["Waymo","deploy","robotaxi"],
                url: "https://www.ocregister.com/2026/05/29/waymo-to-deploy-robotaxi-built-with-zeekr-to-expand-public-rides/"
            },
            {
                date: "2026-05-29",
                title: "20 seconds of terror: California couple's self-driving robotaxi speeds through construction zone, company offers $120 in free rides",
                body: "US News: A California couple had the most harrowing 20 seconds of their life when their self-driving Waymo robotaxi went haywire and began speeding through a h.",
                category: "tech",
                tags: ["seconds","terror","California"],
                url: "https://timesofindia.indiatimes.com/world/us/20-seconds-of-terror-california-couples-self-driving-speeds-through-construction-zone-company-offers-120-in-free-rides/articleshow/131394487.cms"
            },
            {
                date: "2026-05-29",
                title: "Tesla’s robotaxi dreams lag far behind Waymo",
                body: "esla Inc. has just 42 vehicles operating as robotaxis in Texas almost a year after Elon Musk launched the service, a small fraction of the fleet commanded by rival Waymo.",
                category: "launch",
                tags: ["Teslas","robotaxi","dreams"],
                url: "https://www.latimes.com/business/story/2026-05-29/teslas-robotaxi-dreams-lag-far-behind-waymo"
            },
            {
                date: "2026-05-29",
                title: "Waymo to deploy robotaxi built with Zeekr to expand public rides",
                body: "Alphabet Inc.’s Waymo unit will deploy a new autonomous vehicle designed specifically for robotaxi use, offering public rides in California and Arizona without human supervision.",
                category: "partnership",
                tags: ["Waymo","deploy","robotaxi"],
                url: "https://www.mercurynews.com/2026/05/29/waymo-to-deploy-robotaxi-built-with-zeekr-to-expand-public-rides/"
            },
            {
                date: "2026-05-28",
                title: "Self-driving service Waymo launches testing in Northern Virginia",
                body: "Waymo has confirmed it is testing its autonomous ride-hailing vehicles in Northern Virginia.While fully driverless vehicles are currently illegal in the state,",
                category: "launch",
                tags: ["Selfdriving","service","Waymo"],
                url: "https://wjla.com/news/local/waymo-self-driving-testing-automatic-northern-virginia-mapping-driverless"
            },
            {
                date: "2026-05-28",
                title: "Waymo's new Ojai robotaxi looks like it was made for the future, and it's got a brain upgrade, too",
                body: "Waymo’s Ojai robotaxi blends futuristic design with a strong focus on accessibility and next-gen autonomy. Early riders are about to get a taste, while a much bigger rollout is already taking shape.",
                category: "partnership",
                tags: ["Waymos","Ojai","robotaxi"],
                url: "https://www.digitaltrends.com/cars/waymos-new-ojai-robotaxi-looks-like-it-was-made-for-the-future-and-its-got-a-brain-upgrade-too/"
            },
            {
                date: "2026-05-28",
                title: "Waymo opens cheaper Ojai robotaxi built by China's Geely",
                body: "Waymo's new Ojai robotaxi cuts sensors by 42% and costs $75,000 less than the Jaguar I-PACE. Built by Geely's Zeekr in China, it launches in three US cities.",
                category: "launch",
                tags: ["Waymo","opens","cheaper"],
                url: "https://thenextweb.com/news/waymo-ojai-robotaxi-geely-sixth-generation-fleet-cost"
            },
            {
                date: "2026-05-27",
                title: "Waymo suspends robotaxi service in 6 cities after floodwater incidents",
                body: "Waymo temporarily suspended robotaxi service in six United States cities after severe storms and flooding created safety concerns.",
                category: "safety",
                tags: ["Waymo","suspends","robotaxi"],
                url: "https://www.upi.com/Top_News/US/2026/05/27/waymo-floodwaters/6531779913851/"
            },
            {
                date: "2026-05-27",
                title: "Dallas didn’t volunteer to be Waymo’s test track",
                body: "Autonomous vehicles aren’t ready for public roads. Recent incident with Waymo shows why,",
                category: "safety",
                tags: ["Dallas","didnt","volunteer"],
                url: "https://www.dallasnews.com/opinion/commentary/article/waymo-dallas-incidents-autonomous-vehicles-22266718.php"
            },
            {
                date: "2026-05-26",
                title: "Waymo pauses freeway rides in San Francisco, Los Angeles over safety",
                body: "In a letter to the NHTSA, Waymo confirmed it was addressing software in its vehicles that sometimes allowed the robotaxi to enter flooded roadways.",
                category: "safety",
                tags: ["Waymo","pauses","freeway"],
                url: "https://www.vcstar.com/story/news/california/2026/05/26/waymo-suspends-all-freeway-rides-including-san-francisco-and-los-angeles-due-to-safety-concerns/90261233007/"
            },
            {
                date: "2026-05-26",
                title: "Waymo Robotaxi's surprise age checks spark fresh concerns over rider privacy and data use",
                body: "A viral Waymo age-verification incident has sparked fresh concerns over surveillance, privacy and data collection in autonomous robotaxi services",
                category: "safety",
                tags: ["Waymo","Robotaxis","surprise"],
                url: "https://www.firstpost.com/auto/waymo-robotaxis-surprise-age-checks-spark-fresh-concerns-over-rider-privacy-and-data-use-14015558.html"
            },
            {
                date: "2026-05-25",
                title: "Waymo's Bumpy Month: Rides Suspended Amid Roadway Challenges",
                body: "Waymo temporarily suspended rider service in six cities and paused highway rides as the company works to improve its autonomous-driving software.",
                category: "tech",
                tags: ["Waymos","Bumpy","Month"],
                url: "https://www.businessinsider.com/waymo-robotaxi-service-interruptions-pauses-suspensions-freeway-flooded-roads-2026-5"
            },
            {
                date: "2026-05-25",
                title: "Driverless Hazard: Waymo Pauses Service as Robotaxis Drive into Flood Waters",
                body: "Waymo has extended service suspensions to four cities after its autonomous vehicles repeatedly encountered difficulties navigating heavy rain and flooded roadways, an issue that led to a software recall earlier this month.",
                category: "safety",
                tags: ["Driverless","Hazard","Waymo"],
                url: "https://www.breitbart.com/tech/2026/05/25/driverless-hazard-waymo-pauses-service-as-robotaxis-drive-into-flood-waters/"
            },
            {
                date: "2026-05-24",
                title: "Why Nuro thinks being a robotaxi ‘second mover’ gives it an advantage",
                body: "Nuro cofounder and co-CEO Dave Ferguson says his company may be a “second mover” in robotaxis, but it can still get ahead by learning from Waymo’s mistakes.",
                category: "funding",
                tags: ["Nuro","thinks","being"],
                url: "https://www.theverge.com/transportation/936126/nuro-robotaxi-dave-ferguson-interview-uber-lucid-waymo"
            },
            {
                date: "2026-05-23",
                title: "Waymo's self-driving cars are getting stuck in floods",
                body: "Waymo has suspended its robotaxi service in two US cities after two of its self-driving cars became stuck on flooded roads following heavy rainfall, the Google sister company said.",
                category: "tech",
                tags: ["Waymos","selfdriving","cars"],
                url: "https://www.thestar.com.my/tech/tech-news/2026/05/23/waymo039s-self-driving-cars-are-getting-stuck-in-floods"
            },
            {
                date: "2026-05-22",
                title: "Waymo suspends robotaxi service in Dallas",
                body: "Waymo has paused autonomous vehicle operations in Dallas, Austin, Houston, and San Antonio following safety incidents and a software recall related to flooded roads.",
                category: "safety",
                tags: ["Waymo","suspends","robotaxi"],
                url: "https://www.fox4news.com/news/waymo-suspends-robotaxi-service-dallas"
            },
            {
                date: "2026-05-22",
                title: "Waymo takes multi-city pause over flood concerns, halts freeway access",
                body: "The autonomous vehicle unit of Alphabet Inc. said on Thursday it has halted service in Atlanta, Austin, Dallas and Houston amid severe weather.",
                category: "tech",
                tags: ["Waymo","takes","multicity"],
                url: "https://www.mercurynews.com/2026/05/22/waymo-takes-multi-city-pause-on-floods-halts-freeway-access/"
            },
            {
                date: "2026-05-22",
                title: "Waymo suspends freeway rides, pauses Atlanta operations amid safety fixes",
                body: "Alphabet’s Waymo said on Thursday it has suspended its robotaxi service on freeways in the United States and paused its operations in Atlanta, Georgia as it updates software to improve performance around construction zones and flooded roadways",
                category: "safety",
                tags: ["Waymo","suspends","freeway"],
                url: "https://www.nbcnews.com/tech/tech-news/waymo-suspends-freeway-rides-pauses-atlanta-operations-safety-fixes-rcna346510"
            },
            {
                date: "2026-05-21",
                title: "Alphabet's Waymo Pauses Services in Atlanta Due to Flooding",
                body: "Alphabet's Waymo has paused its robotaxi services in Atlanta, Georgia due to flooding, TechCrunch reported Thursday, citing the company.\nWaymo has also halted services in San Antonio, Texas,...",
                category: "tech",
                tags: ["Alphabets","Waymo","Pauses"],
                url: "https://www.marketscreener.com/news/alphabet-s-waymo-pauses-services-in-atlanta-due-to-flooding-ce7f5adede81ff25"
            },
            {
                date: "2026-05-21",
                title: "Alphabet's Waymo Pauses Services in Atlanta Due to Flooding",
                body: "Alphabet's Waymo has paused its robotaxi services in Atlanta, Georgia due to flooding, TechCrunch reported Thursday, citing the company.\nWaymo has also halted services in San Antonio, Texas,...",
                category: "tech",
                tags: ["Alphabets","Waymo","Pauses"],
                url: "https://www.marketscreener.com/news/alphabet-s-waymo-pauses-services-in-atlanta-due-to-flooding-ce7f5adede8df323"
            },
            {
                date: "2026-05-21",
                title: "Waymo Pauses Atlanta Services as Robotaxis End Up Driving Into Floodwaters",
                body: "Waymo’s robotaxi fleet is facing safety and reliability concerns, with incidents involving floods, traffic violations, and accidents prompting recalls, investigations, and service pauses.",
                category: "funding",
                tags: ["Waymo","Pauses","Atlanta"],
                url: "https://www.firstpost.com/tech/waymo-pauses-atlanta-services-as-robotaxis-end-up-driving-into-floodwaters-14013794.html"
            },
            {
                date: "2026-05-17",
                title: "Robotaxi Rebellion: 50 Waymo Self-Driving Cars Circle Atlanta Neighborhood for Hours at a Time",
                body: "Approximately 50 autonomous Waymo robotaxis have been circling a residential cul-de-sac in northwest Atlanta for hours at a time, raising safety concerns among local families and disrupting daily life in the quiet neighborhood.",
                category: "safety",
                tags: ["Robotaxi","Rebellion","Waymo"],
                url: "https://www.breitbart.com/politics/2026/05/17/robotaxi-rebellion-50-waymo-self-driving-cars-circle-atlanta-neighborhood-for-hours-at-a-time/"
            },
            {
                date: "2026-05-17",
                title: "Weekend Round-Up: Li Auto's New SUV, Chinese Automakers Eye Europe, Waymo's Robotaxi Recall And Trump's S",
                body: "Auto roundup highlighted Li Auto's SUV launch, Chinese EV expansion into Europe, Waymo's robotaxi recall and U.S. concerns over Chinese EVs.",
                category: "launch",
                tags: ["Weekend","RoundUp","Autos"],
                url: "https://www.benzinga.com/markets/tech/26/05/52624803/weekend-round-up-li-autos-new-suv-chinese-automakers-eye-europe-waymos-robotaxi-recall-and-trumps-stance-on-chinese-evs"
            },
            {
                date: "2026-05-17",
                title: "Robotaxi Rebellion: 50 Waymo Self-Driving Cars Circle Atlanta Neighborhood for Hours at a Time",
                body: "Approximately 50 autonomous Waymo robotaxis have been circling a residential cul-de-sac in northwest Atlanta for hours at a time, raising safety concerns among local families and disrupting daily life in the quiet neighborhood.",
                category: "safety",
                tags: ["Robotaxi","Rebellion","Waymo"],
                url: "https://www.breitbart.com/tech/2026/05/17/robotaxi-rebellion-50-waymo-self-driving-cars-circle-atlanta-neighborhood-for-hours-at-a-time/"
            },
            {
                date: "2026-05-15",
                title: "Uber-Waymo Partnership On The Rocks? Exec Shares 'Scary' SF Robotaxi Moment, Slam AV Rollout",
                body: "Uber's partnership with Waymo could reportedly be facing issues as Uber executives advocate for hyrbid approach to ride-hailing.",
                category: "partnership",
                tags: ["UberWaymo","Partnership","Rocks"],
                url: "https://www.benzinga.com/markets/tech/26/05/52589747/uber-waymo-partnership-on-the-rocks-exec-shares-scary-sf-robotaxi-moment-slam-av-rollout"
            },
            {
                date: "2026-05-15",
                title: "Dallas residents raise safety concerns as Waymo expands",
                body: "Viral videos, neighborhood complaints, and a recent software recall are prompting new scrutiny of autonomous vehicles operating across the city.",
                category: "funding",
                tags: ["Dallas","residents","raise"],
                url: "https://www.cbsnews.com/texas/news/waymo-dallas-safety-concerns-robotaxi-complaints-recall/"
            },
            {
                date: "2026-05-14",
                title: "Waymo recalls 3,791 autonomous taxis over flood risk defect",
                body: "Waymo recalled 3,791 self-driving vehicles after a defect was found that causes them to enter flooded roads.",
                category: "safety",
                tags: ["Waymo","recalls","3791"],
                url: "https://www.dailycamera.com/2026/05/14/waymo-recalls-autonomous-taxis-software-defect-flooded-roadways/"
            },
            {
                date: "2026-05-14",
                title: "Waymo recalls 3,791 autonomous taxis over flood risk defect",
                body: "Waymo recalled 3,791 self-driving vehicles after a defect was found that causes them to enter flooded roads.",
                category: "safety",
                tags: ["Waymo","recalls","3791"],
                url: "https://www.courant.com/2026/05/14/waymo-recalls-autonomous-taxis-software-defect-flooded-roadways/"
            },
            {
                date: "2026-05-14",
                title: "Waymo recalls 3,791 autonomous taxis over flood risk defect",
                body: "Waymo recalled 3,791 self-driving vehicles after a defect was found that causes them to enter flooded roads.",
                category: "safety",
                tags: ["Waymo","recalls","3791"],
                url: "https://www.pilotonline.com/2026/05/14/waymo-recalls-autonomous-taxis-software-defect-flooded-roadways/"
            },
            {
                date: "2026-05-13",
                title: "Cathie Wood Remains Bullish About Tesla’s Robotaxi. TSLA Stock Is Waiting for a Financial Trigger Higher.",
                body: "The celebrity fund manager believes that Robotaxi will stay ahead of Waymo.",
                category: "funding",
                tags: ["Cathie","Wood","Remains"],
                url: "https://www.barchart.com/story/news/1911815/cathie-wood-remains-bullish-about-teslas-robotaxi-tsla-stock-is-waiting-for-a-financial-trigger-higher"
            },
            {
                date: "2026-05-13",
                title: "Regional: Waymo Issued Voluntary Recall Notice For Software After Self-Driving Car Drove Into Flood Water",
                body: "The autonomous ride company Waymo voluntarily recalled its entire fleet's software last month after one of the vehicles drove into a flooded lane in San Antonio, Texas.",
                category: "safety",
                tags: ["Regional","Waymo","Issued"],
                url: "https://www.sfgate.com/news/bayarea/article/regional-waymo-issued-voluntary-recall-notice-22257942.php"
            },
            {
                date: "2026-05-13",
                title: "Waymo recalls thousands of autonomous vehicles following safety incident",
                body: "Nearly 3,800 Waymo vehicles have been recalled after a defect was identified that may cause autonomous cars to slow down but not fully stop in dangerous conditions",
                category: "safety",
                tags: ["Waymo","recalls","thousands"],
                url: "https://www.foxbusiness.com/lifestyle/waymo-recalls-massive-autonomous-fleet-incident-flags-major-safety-issue"
            },
            {
                date: "2026-05-12",
                title: "Waymo recalls nearly 3,800 robotaxis after software flaw allowed vehicles to drive into floodwater",
                body: "Waymo issued a safety recall of about 3,800 autonomous vehicles due to a software defect that could allow robotaxis to drive into floodwaters. (AP Photo)",
                category: "safety",
                tags: ["Waymo","recalls","nearly"],
                url: "https://www.wltx.com/article/news/nation-world/waymo-recalls-robotaxis-software-flaw-allowed-vehicles-to-drive-into-floodwater/507-f4a92f83-4cda-4393-9807-fe1b460fc894"
            },
            {
                date: "2026-05-12",
                title: "Activists and City Council want Waymo stopped in Philadelphia until concerns are answered",
                body: "City Council is trying to asses how autonomous rideshare cars might affect Philadelphia and what they can do about it.",
                category: "tech",
                tags: ["Activists","City","Council"],
                url: "https://www.inquirer.com/transportation/waymo-driverless-taxi-rideshare-city-council-20260512.html"
            },
            {
                date: "2026-05-12",
                title: "Waymo recalls robotaxis after vehicle drove on flooded road",
                body: "Waymo is recalling thousands of robotaxis to fix a software issue that could cause the autonomous vehicles to drive on flooded roads.",
                category: "safety",
                tags: ["Waymo","recalls","robotaxis"],
                url: "https://www.mercurynews.com/2026/05/12/waymo-recalls-robotaxis-after-vehicle-drove-on-flooded-road/"
            },
            {
                date: "2026-05-11",
                title: "Boy racers? No, it’s self-driving cars keeping us up at night",
                body: "Waymo’s autonomous Jaguars are being tested in London — but residents are being driven to distraction by attempts to reverse out of a cul-de-sac in Shoreditch",
                category: "tech",
                tags: ["racers","selfdriving","cars"],
                url: "https://www.thetimes.com/uk/london/article/self-driving-cars-shoreditch-waymo-7ss7nrw2n"
            },
            {
                date: "2026-05-11",
                title: "Robotaxi drives off from airport with passenger's suitcase",
                body: "Waymo passenger Di Jin says a robotaxi drove off with his suitcase at San José airport. The company eventually agreed to cover shipping after he pushed back.",
                category: "tech",
                tags: ["Robotaxi","drives","airport"],
                url: "https://www.foxnews.com/tech/robotaxi-drives-off-from-airport-passengers-suitcase"
            },
            {
                date: "2026-05-08",
                title: "Uber Sold Its AV Unit; Now It's The Industry's Gatekeeper",
                body: "Uber shifts to a tech-agnostic, capital-light autonomous strategy via $10B partnerships with Waymo, Baidu & more—see what it means for UBER. Click to read.",
                category: "partnership",
                tags: ["Uber","Sold","Unit"],
                url: "https://seekingalpha.com/article/4901609-uber-sold-its-av-unit-now-its-the-industrys-gatekeeper"
            },
            {
                date: "2026-05-07",
                title: "Operational Leverage",
                body: "Investor Gary Black believes Uber could lead the Robotaxi sector ahead of Tesla and Waymo, due to Uber's large user base.",
                category: "funding",
                tags: ["Operational","Leverage"],
                url: "https://www.benzinga.com/markets/tech/26/05/52358734/gary-black-thinks-ubers-operational-leverage-could-boost-robotaxi-efforts-vs-tesla-waymo-there-will-be-no-reason"
            },
            {
                date: "2026-05-04",
                title: "Tesla's Robotaxi Opportunity Is Dead In Light Of Waymo's Dominance",
                body: "Tesla stock is rated a \"Strong Sell\" as its robotaxi efforts trail Waymo’s scale and safety data, risking further underperformance. Learn more about TSLA here.",
                category: "safety",
                tags: ["Teslas","Robotaxi","Opportunity"],
                url: "https://seekingalpha.com/article/4898008-teslas-robotaxi-opportunity-is-dead-in-light-of-waymos-dominance"
            },
            {
                date: "2026-05-04",
                title: "Autonomous Vehicle Funding Hits $19 Billion, With Most Going to Waymo",
                body: "The Autonomous Vehicle sector saw the largest capital backing its seen in more than 10 years, but the money concentrated toward fewer companies.",
                category: "funding",
                tags: ["Autonomous","Vehicle","Funding"],
                url: "https://www.businessinsider.com/autonomous-vehicle-industry-funding-cycles-vc-deals-waymo-robotaxis-2026-5"
            },
            {
                date: "2026-05-02",
                title: "Waymo leaves passenger at California Airport without luggage",
                body: "A Bay Area businessman’s first ride in a driverless Waymo turned into an airport nightmare when the robotaxi allegedly sped off with his luggage still locked in the trunk.",
                category: "launch",
                tags: ["Waymo","leaves","passenger"],
                url: "https://nypost.com/2026/05/01/us-news/waymo-leaves-passenger-at-california-airport-without-luggage/"
            },
            {
                date: "2026-05-01",
                title: "Robotaxi Boom Row: How Waymo and Tesla Are Racing to Dominate US Streets",
                body: "The robotaxi industry in the United States is experiencing rapid growth, with numerous companies launching or planning driverless ride services in various cities. , US News, Times Now",
                category: "launch",
                tags: ["Robotaxi","Boom","Waymo"],
                url: "https://www.timesnownews.com/world/us/us-news/robotaxi-boom-row-how-waymo-and-tesla-are-racing-to-dominate-us-streets-article-154219663"
            },
            {
                date: "2026-04-29",
                title: "Waymo Eyes Portland for Robotaxi Expansion, With Testing Already Underway",
                body: "You may soon see the self-driving robotaxis​ in Oregon's City of Roses.",
                category: "tech",
                tags: ["Waymo","Eyes","Portland"],
                url: "https://www.cnet.com/roadshow/news/waymo-portland-oregon-robotaxi-expansion-driver-technology/"
            },
            {
                date: "2026-04-29",
                title: "Waymo teams up with Waze to spot potholes faster",
                body: "Waymo and Waze are partnering to detect potholes in real time using robotaxi sensors, helping cities in San Francisco, Los Angeles, Phoenix, Austin and Atlanta respond faster.",
                category: "partnership",
                tags: ["Waymo","teams","Waze"],
                url: "https://www.foxnews.com/tech/waymo-teams-waze-spot-potholes-faster"
            },
            {
                date: "2026-04-28",
                title: "Tesla: Disastrous Robotaxi Checkup",
                body: "Tesla's robotaxi rollout is stalling amid hardware/software limits, rising capex, and Waymo pressure. Click here to find out why TSLA is a Sell.",
                category: "tech",
                tags: ["Tesla","Disastrous","Robotaxi"],
                url: "https://seekingalpha.com/article/4894479-tesla-disastrous-robotaxi-checkup"
            },
            {
                date: "2026-04-25",
                title: "Waymo Robotaxi Service Paused in San Antonio After Vehicle Swept Away by Floodwaters",
                body: "Waymo, the automated self-driving taxi service and subsidiary of Alphabet Inc., paused operations in the Alamo City after one of its unoccupied driverless vehicles was swept away in a low-water crossing on Monday night. The service has yet to resume during the busy “Fiesta” celebration period in San Antonio. | Border / Cartel Chronicles",
                category: "tech",
                tags: ["Waymo","Robotaxi","Service"],
                url: "https://www.breitbart.com/politics/2026/04/25/waymo-robotaxi-service-paused-in-san-antonio-after-vehicle-swept-away-by-floodwaters/"
            },
            {
                date: "2026-04-25",
                title: "Waymo Robotaxi Service Paused in San Antonio After Vehicle Swept Away by Floodwaters",
                body: "Waymo, the automated self-driving taxi service and subsidiary of Alphabet Inc., paused operations in the Alamo City after one of its unoccupied driverless vehicles was swept away in a low-water crossing on Monday night. The service has yet to resume during the busy “Fiesta” celebration period in San Antonio. | Border / Cartel Chronicles",
                category: "tech",
                tags: ["Waymo","Robotaxi","Service"],
                url: "https://www.breitbart.com/border/2026/04/25/waymo-robotaxi-service-paused-in-san-antonio-after-vehicle-swept-away-by-floodwaters/"
            },
            {
                date: "2026-04-24",
                title: "Waymo robotaxi drives through police cordon set up after London stabbing",
                body: "A Waymo robotaxi drove into a police cordon in Harlesden, west London, on Wednesday, during investigation into a double stabbing.",
                category: "funding",
                tags: ["Waymo","robotaxi","drives"],
                url: "https://metro.co.uk/2026/04/24/waymo-robotaxi-drives-police-cordon-set-london-stabbing-28101112/"
            },
            {
                date: "2026-04-23",
                title: "Tesla’s First-Mover Edge Is Slipping-And Waymo Is Closing In",
                body: "Waymo's scaling robotaxi fleet could challenge Tesla's first-mover edge as commercialization—not tech—defines the next phase of autonomy.",
                category: "launch",
                tags: ["Teslas","FirstMover","Edge"],
                url: "https://www.benzinga.com/analyst-stock-ratings/analyst-color/26/04/52006552/teslas-first-mover-edge-is-slipping-and-waymo-is-closing-in"
            },
            {
                date: "2026-04-22",
                title: "Waymo: Where it’s available, upcoming cities, and new features [April 2026]",
                body: "Waymo autonomous vehicles date back to Google’s self-driving car project that started in 2009. As of today, you can get...",
                category: "launch",
                tags: ["Waymo","Where","available"],
                url: "https://9to5google.com/2026/04/22/waymo-new-cities-features/"
            },
            {
                date: "2026-04-21",
                title: "Exclusive: Startup Humble debuts autonomous truck targeting $900 billion U.S. freight industry",
                body: "Built by veterans of Tesla, Waymo, and Otto, Humble’s approach challenges how autonomous trucking has been done so far.",
                category: "launch",
                tags: ["Exclusive","Startup","Humble"],
                url: "https://fortune.com/2026/04/21/exclusive-humble-freight-autonomous-truck-eclipse-trucking/"
            },
            {
                date: "2026-04-19",
                title: "Tesla's robotaxis come to Dallas, Houston as Musk's vision takes shape",
                body: "Tesla's move comes as the robotaxi business has regained momentum with Alphabet'ss Waymo and Amazon's Zoox speeding up expansion.",
                category: "tech",
                tags: ["Teslas","robotaxis","come"],
                url: "https://www.dallasnews.com/business/technology/article/tesla-s-robotaxis-come-dallas-houston-musk-s-22214695.php"
            },
            {
                date: "2026-04-17",
                title: "Tesla: The Stock Market’s Valuation Laws Don’t Apply Here (Rating Upgrade) (NASDAQ:TSLA)",
                body: "Tesla's risks include stronger robotaxi execution from Waymo and Baidu, EV price pressure from BYD, and capital intensity during scaling. Learn more about TSLA stock here.",
                category: "funding",
                tags: ["Tesla","Stock","Markets"],
                url: "https://seekingalpha.com/article/4891659-tesla-stock-market-valuation-laws-dont-apply-here-rating-upgrade"
            },
            {
                date: "2026-04-15",
                title: "Waymo is taking steps to get its robotaxis on Toronto streets. But roadblocks await",
                body: "The autonomous taxi operator Waymo appears to be taking steps to break into the Canadian market, eyeing Toronto as a new testing ground for its self-driving fleet. But it may face technological, political and environmental roadblocks — including the harsh reality of Canadian winters — as it seeks to expand north.",
                category: "expansion",
                tags: ["Waymo","taking","steps"],
                url: "https://www.cbc.ca/news/business/waymo-ontario-self-driving-cars-9.7163535"
            },
            {
                date: "2026-04-15",
                title: "Waymo launches robotaxi testing in London, advancing toward first major international rollout",
                body: "Waymo has begun testing autonomous vehicles in London as it prepares for a potential 2026 robotaxi launch, expanding its global self-driving trials beyond the US",
                category: "launch",
                tags: ["Waymo","launches","robotaxi"],
                url: "https://www.firstpost.com/tech/waymo-launches-robotaxi-testing-in-london-advancing-toward-first-major-international-rollout-14000896.html"
            },
            {
                date: "2026-04-15",
                title: "Wayve raises $60M from chip giants Qualcomm, AMD, Arm to challenge Waymo with mapless autonomous driving AI",
                body: "Wayve just pulled more of the semiconductor world into its orbit—and it’s not a vanity move. The London-based autonomous driving startup said Wednesday it secured $60 million in fresh backing from Qualcomm, AMD, and Arm Holdings, adding three of the industry’s most influential chipmakers to a cap table that already includes Nvidia. The new investment",
                category: "funding",
                tags: ["Wayve","raises","chip"],
                url: "https://techstartups.com/2026/04/15/wayve-raises-60m-from-chip-giants-qualcomm-amd-arm-to-challenge-waymo-with-mapless-autonomous-driving-ai/"
            },
            {
                date: "2026-04-15",
                title: "Mamdani's Waymo Ban Is the Wrong Way to Regulate Robotaxis",
                body: "A few years ago, I sat around with friends debating when human-driven cars would no longer be allowed on the island of Manhattan. Not whether autonomous vehicles would take over. Instead, it’s autonomous vehicles that have been effectively banned from the island of Manhattan.",
                category: "regulation",
                tags: ["Mamdanis","Waymo","Wrong"],
                url: "https://www.bloomberg.com/opinion/articles/2026-04-15/waymo-s-ban-in-manhattan-shows-how-not-to-regulate-autonomous-vehicles"
            },
            {
                date: "2026-04-14",
                title: "London gets closer to its first robotaxi service as Waymo begins testing",
                body: "Waymo's commercial service will eventually follow testing if the U.K. government approves.",
                category: "launch",
                tags: ["London","gets","closer"],
                url: "https://techcrunch.com/2026/04/14/london-gets-closer-to-its-first-robotaxi-service-as-waymo-begins-testing/"
            },
            {
                date: "2026-04-12",
                title: "Waymo and Waze owned by Google parent Alphabet are teaming up to share information with American cities on …",
                body: "Tech News News: The two Alphabet-owned companies have announced a pilot programme that will share road condition data with local governments, using Waymo’s robotaxi s.",
                category: "tech",
                tags: ["Waymo","Waze","owned"],
                url: "https://timesofindia.indiatimes.com/technology/tech-news/waymo-and-waze-owned-by-google-parent-alphabet-are-teaming-up-to-share-information-with-american-cities-on-/articleshow/130204900.cms"
            },
            {
                date: "2026-04-10",
                title: "Alphabet's Tesla Robotaxi Rival Waymo Announces Partnership With Waze To Help Cities Fix Potholes",
                body: "Waymo and Waze join hands to fix potholes in cities served by the company, providing real-time pothole data to authorities and users.",
                category: "partnership",
                tags: ["Alphabets","Tesla","Robotaxi"],
                url: "https://www.benzinga.com/markets/tech/26/04/51749020/alphabets-tesla-robotaxi-rival-waymo-announces-partnership-with-waze-to-help-cities-fix-potholes"
            },
            {
                date: "2026-04-09",
                title: "California bill would require robotaxi companies to hire humans for emergencies",
                body: "Waymo representatives sat in Sacramento as California's state Senate transportation committee passed a bill 7-2.",
                category: "tech",
                tags: ["California","bill","would"],
                url: "https://www.mercurynews.com/2026/04/09/california-bill-would-require-robotaxi-companies-to-hire-humans-for-emergencies/"
            },
            {
                date: "2026-04-08",
                title: "California bill would require robotaxi companies to hire humans for emergencies",
                body: "Waymo representatives sat in Sacramento as California's state Senate transportation committee passed a bill 7-2.",
                category: "tech",
                tags: ["California","bill","would"],
                url: "https://www.ocregister.com/2026/04/08/california-bill-would-require-robotaxi-companies-to-hire-humans-for-emergencies/"
            },
            {
                date: "2026-04-08",
                title: "California bill would require robotaxi companies to hire humans for emergencies",
                body: "Waymo representatives sat in Sacramento as California's state Senate transportation committee passed a bill 7-2.",
                category: "tech",
                tags: ["California","bill","would"],
                url: "https://www.sandiegouniontribune.com/2026/04/08/california-bill-would-require-robotaxi-companies-to-hire-humans-for-emergencies/"
            },
            {
                date: "2026-04-07",
                title: "Waymo begins testing in Chicago as bill seeks to legalize autonomous vehicles",
                body: "From Capitol News Illinois: A bill in the legislature would eventually allow driverless vehicles to operate in Illinois counties that have more than 1 million residents, plus Sangamon and three downstate jurisdictions. They could replace rideshare and taxi drivers",
                category: "launch",
                tags: ["Waymo","begins","testing"],
                url: "https://www.shawlocal.com/news/2026/04/07/waymo-begins-testing-in-chicago-as-bill-seeks-to-legalize-autonomous-vehicles/"
            },
            {
                date: "2026-04-07",
                title: "Waymo Opens Driverless Rides to the Public in Nashville",
                body: "Later this year, you'll be able to hail the robotaxi through the Lyft app as well.",
                category: "tech",
                tags: ["Waymo","Opens","Driverless"],
                url: "https://www.cnet.com/roadshow/news/waymo-opens-driverless-rides-nashville/"
            },
            {
                date: "2026-04-07",
                title: "Alphabet's Waymo Ride Launches in Nashville",
                body: "Alphabet's Waymo said Tuesday that it launched its autonomous ride-hailing service in Nashville, Tennessee.\nThe company said it is now offering fully autonomous rides in Nashville through its...",
                category: "launch",
                tags: ["Alphabets","Waymo","Ride"],
                url: "https://www.marketscreener.com/news/alphabet-s-waymo-ride-launches-in-nashville-ce7e51d3de81f122"
            },
            {
                date: "2026-04-06",
                title: "The Next Battleground for Robotaxis",
                body: "Waymo’s planned launch of robotaxis in London highlights both the transformative potential and unresolved economic challenges of autonomous mobility.",
                category: "launch",
                tags: ["Next","Battleground","Robotaxis"],
                url: "https://oilprice.com/Energy/Energy-General/The-Next-Battleground-for-Robotaxis.html"
            },
            {
                date: "2026-04-04",
                title: "Waymo messes up pick up in Los Angeles drive-thru",
                body: "Video shows the autonomous vehicle slowly creeping through the lane in the opposite direction.",
                category: "tech",
                tags: ["Waymo","messes","pick"],
                url: "https://nypost.com/2026/04/04/lifestyle/waymo-messes-up-pick-up-in-los-angeles-drive-thru/"
            },
            {
                date: "2026-04-04",
                title: "Waymo in London: The ultimate test for autonomous driving",
                body: "Google's robotaxi subsidiary Waymo ventures into Europe. It explores the limits of AI systems and city politics in London's narrow street maze.",
                category: "tech",
                tags: ["Waymo","London","ultimate"],
                url: "https://www.heise.de/en/news/Waymo-in-London-The-ultimate-test-for-autonomous-driving-11245925.html"
            },
            {
                date: "2026-04-01",
                title: "Passengers stranded in moving traffic after robotaxi outage in China's Wuhan",
                body: "More than 100 Baidu robotaxis stopped running in the Chinese city of Wuhan because of a system malfunction, leaving some passengers stranded in moving traffic. Reports started coming in around 9 p.m. on Tuesday night, with Chinese media saying police rescued some passengers. No one was hurt. Some people stepped out of the stationary vehicles on their own, while others stayed inside because their cars stopped in the middle lane of an elevated ring road. In San Francisco, many of Waymo’s self-driv",
                category: "launch",
                tags: ["Passengers","stranded","moving"],
                url: "https://www.ajc.com/news/2026/04/passengers-stranded-in-moving-traffic-after-robotaxi-outage-in-chinas-wuhan/"
            },
            {
                date: "2026-04-01",
                title: "Waymo Is Quickly Expanding to More Cities. Everything to Know About the Robotaxi",
                body: "Here's where the self-driving company operates and where it's headed soon.",
                category: "expansion",
                tags: ["Waymo","Quickly","Expanding"],
                url: "https://www.cnet.com/roadshow/news/waymo-robotaxis-everything-to-know/"
            },
            {
                date: "2026-03-31",
                title: "Robotaxi companies refuse to say how often their AVs need remote help",
                body: "Aurora, May Mobility, Motional, Nuro, Tesla, Waymo, and Zoox all refused to cough up a number during Senator Ed Markey's recent investigation.",
                category: "funding",
                tags: ["Robotaxi","companies","refuse"],
                url: "https://techcrunch.com/2026/03/31/robotaxi-companies-refuse-to-say-how-often-their-avs-need-remote-help/"
            },
            {
                date: "2026-03-31",
                title: "Waymo starts robotaxi services at San Antonio International Airport",
                body: "It's the fourth airport Waymo is serving, adding to Phoenix Sky Harbor, San Francisco, and San Jose International airports.",
                category: "launch",
                tags: ["Waymo","starts","robotaxi"],
                url: "https://techcrunch.com/2026/03/31/waymo-starts-robotaxi-services-at-san-antonio-international-airport/"
            },
            {
                date: "2026-03-30",
                title: "CEO Says Robotaxi Tech Will Eventually Be in Personal Cars",
                body: "Waymo co-CEO Dmitri Dolgov said product lines will converge, where Waymo will have a ride-hailing service and apply its tech in personal cars.",
                category: "tech",
                tags: ["Says","Robotaxi","Tech"],
                url: "https://www.businessinsider.com/waymo-ceo-dmitri-dolgov-robotaxi-technology-in-personal-cars-2026-3"
            },
            {
                date: "2026-03-27",
                title: "Waymo’s skyrocketing ridership in one chart",
                body: "Waymo's weekly paid robotaxi trips have increased tenfold in less than two years.",
                category: "tech",
                tags: ["Waymos","skyrocketing","ridership"],
                url: "https://techcrunch.com/2026/03/27/waymo-skyrocketing-ridership-in-one-chart/"
            },
            {
                date: "2026-03-25",
                title: "In a pinch, Waymo relies on cops and firefighters to move its robotaxis.",
                body: "The company has a roadside assistance team that it dispatches to move vehicles when they get trapped. But sometimes Waymo needs emergency responders to actually get behind the wheel. TechCrunch got the 911 dispatches and incident reports from California:\n> “Highway patrol turned everyone around, but unfortunately our car is not able to turn around,” one of Waymo’s remote assistance workers told an area 911 dispatcher, according to a recording obtained by TechCrunch in a public records request. T",
                category: "safety",
                tags: ["pinch","Waymo","relies"],
                url: "https://www.theverge.com/transportation/900857/in-a-pinch-waymo-relies-on-cops-and-firefighters-to-move-its-robotaxis"
            },
            {
                date: "2026-03-25",
                title: "‘No common sense’: Ride in a robotaxi shows the promise - and limits",
                body: "As Waymo expands, experts say autonomous cars still struggle with the unpredictability and social norms of real-world driving",
                category: "expansion",
                tags: ["common","sense","Ride"],
                url: "https://www.theglobeandmail.com/drive/mobility/article-no-common-sense-ride-in-a-robotaxi-shows-the-promise-and-limits-of/"
            },
            {
                date: "2026-02-12",
                title: "Waymo Begins Deploying Next-Gen Ojai Robotaxis",
                body: "Waymo has started deploying its sixth-generation autonomous vehicle, codenamed Ojai, based on the Zeekr RT platform. The new robotaxis are designed for high-volume manufacturing and feature a streamlined sensor suite to extend Waymo's U.S. lead in autonomous ride-hailing.",
                category: "tech",
                tags: ["Ojai", "6th-Gen", "Zeekr RT"],
                url: "https://www.cnbc.com/2026/02/12/waymo-begins-deploying-next-gen-ojai-robotaxis-to-extend-its-us-lead.html"
            },
            {
                date: "2026-02-02",
                title: "Waymo Raises $16B at $126B Valuation to Scale Globally",
                body: "Waymo announced a massive $16 billion funding round led by Sequoia Capital, DST Global, and Dragoneer, valuing the company at roughly $126 billion post-money — more than double its $45 billion valuation from October 2024. The funds will fuel expansion to 20+ new cities including Tokyo and London.",
                category: "funding",
                tags: ["$16B", "Sequoia", "Global Expansion"],
                url: "https://techcrunch.com/2026/02/02/waymo-raises-16-billion-round-to-scale-robotaxi-fleet-london-tokyo/"
            },
            {
                date: "2025-12-16",
                title: "Waymo Drives 2025 Robotaxi Boom, Triples Annual Rides to 15M",
                body: "Waymo tripled its annual ride volume in 2025 to 15 million rides, surpassing 20 million lifetime rides. The company now provides about 400,000 paid rides per week across six U.S. metro areas and targets 1 million weekly rides by end of 2026.",
                category: "launch",
                tags: ["15M Rides", "400K/Week", "Milestone"],
                url: "https://www.cnbc.com/2025/12/16/waymo-amazon-zoox-tesla-robotaxi-expansion.html"
            },
            {
                date: "2025-10-22",
                title: "Waymo Expands Robotaxi Service to Atlanta",
                body: "Waymo launched its autonomous ride-hailing service in Atlanta, Georgia, making it the company's sixth operational U.S. metro area. The service initially covers Midtown, Buckhead, and parts of downtown Atlanta with plans to expand the service zone.",
                category: "expansion",
                tags: ["Atlanta", "6th City", "Waymo One"],
                url: "https://awisee.com/blog/waymo-statistics/"
            },
            {
                date: "2025-06-25",
                title: "Waymo Begins Testing in Tokyo as First International Market",
                body: "Waymo commenced autonomous vehicle testing on public roads in Tokyo, marking its first operations outside the United States. The testing is part of a partnership with Nihon Kotsu, Japan's largest taxi operator, with commercial service planned for 2026.",
                category: "expansion",
                tags: ["Tokyo", "International", "Nihon Kotsu"],
                url: "https://mexicobusiness.news/automotive/news/waymo-aims-1-million-weekly-us-robotaxi-rides-2026"
            }
        ]
    },
    {
        id: "mobileye",
        name: "Mobileye",
        color: "#00A1E0",
        news: [
            {
                date: "2026-06-16",
                title: "Mobileye Looks to Launch U.S. Robotaxi Business in U.S. Next Year",
                body: "By Robb M. Stewart\nIntel's Mobileye autonomous driving arm aims to launch a robotaxi business in the U.S. next year.\nMobileye said Tuesday it plans to expand its activities beyond supplying...",
                category: "launch",
                tags: ["Mobileye","Looks","Launch"],
                url: "https://www.marketscreener.com/news/mobileye-looks-to-launch-u-s-robotaxi-business-in-u-s-next-year-ce7f5cdfdd8df520"
            },
            {
                date: "2026-06-16",
                title: "Mobileye Plans to Set Up Vertically Integrated Robotaxi Business; Shares Up Pre-Bell",
                body: "Mobileye Global plans full ownership of an autonomous ride-hailing business, expanding its robotaxi activities beyond supplying self-driving technology, the company said Tuesday.\nMobileye plans to...",
                category: "expansion",
                tags: ["Mobileye","Plans","Vertically"],
                url: "https://www.marketscreener.com/news/mobileye-plans-to-set-up-vertically-integrated-robotaxi-business-shares-up-pre-bell-ce7f5cdfda81f22d"
            },
            {
                date: "2026-02-10",
                title: "Mahindra Selects Mobileye SuperVision for Next-Gen Models",
                body: "Mahindra & Mahindra has selected Mobileye's SuperVision and Surround ADAS for at least six upcoming models, with production expected to begin in 2027. Both solutions will be powered by Mobileye's EyeQ6 High system-on-chip.",
                category: "partnership",
                tags: ["Mahindra", "SuperVision", "EyeQ6"],
                url: "https://www.businesswire.com/news/home/20260210772101/en/Mahindra-Selects-Mobileyes-SuperVision-and-Surround-ADAS-for-Next-Gen-Models"
            },
            {
                date: "2026-01-07",
                title: "Mobileye at CES 2026: Autonomous Drive Platform for Oslo Transit",
                body: "At CES 2026, Mobileye announced its Drive self-driving system will be deployed for public transport vehicles in Oslo, Norway as early as spring 2026. The company also showcased its EyeQ6 Lite chip for accelerating global ADAS upgrades.",
                category: "launch",
                tags: ["CES 2026", "Oslo", "Public Transit"],
                url: "https://www.mobileye.com/press-kit/mobileye-at-ces-2026/"
            },
            {
                date: "2025-12-15",
                title: "Mobileye Lays Off 200 Employees as It Navigates Transition Year",
                body: "Mobileye announced layoffs of approximately 200 employees, or 5% of its global workforce, as the company navigates what it calls a 'transition year' while shifting focus from legacy EyeQ chips to the next-generation EyeQ6 platform.",
                category: "funding",
                tags: ["Layoffs", "Transition", "Restructure"],
                url: "https://simplywall.st/stocks/us/automobiles/nasdaq-mbly/mobileye-global/news/mobileye-mbly-leans-on-eyeq-shipments-as-2026-transition-yea"
            },
            {
                date: "2025-11-18",
                title: "Mobileye Secures Major DMS Program with Leading U.S. Automaker",
                body: "A major US-based automaker selected Mobileye's EyeQ6H to power future advanced driver assistance systems with hands-free driving on select highways across millions of vehicles worldwide, including a Driver Monitoring System (DMS).",
                category: "partnership",
                tags: ["US Automaker", "DMS", "EyeQ6H"],
                url: "https://www.mobileye.com/news/mobileye-secures-major-dms-production-program-with-leading-us-automaker/"
            },
            {
                date: "2025-09-20",
                title: "Mobileye EyeQ6 Lite Launches to Speed ADAS Upgrades Globally",
                body: "Mobileye launched its EyeQ6 Lite chip, a cost-effective solution designed to help automakers rapidly upgrade their ADAS offerings worldwide. The chip brings next-gen perception capabilities to mainstream vehicle segments at a lower price point.",
                category: "tech",
                tags: ["EyeQ6 Lite", "ADAS", "Cost-Effective"],
                url: "https://www.mobileye.com/news/mobileye-eyeq6-lite-launches-to-speed-adas-upgrades-worldwide/"
            }
        ]
    },
    {
        id: "wayve",
        name: "Wayve",
        color: "#FF4081",
        news: [
            {
                date: "2026-10-09",
                title: "Stellantis CEO says Wayve tie-up can cut self-driving costs, development time",
                body: "TURIN, Oct 9 (Reuters) - Stellantis CEO Antonio ⁠Filosa said on Friday the automaker's partnership with British startup Wayve could help ⁠slash development times and costs for advanced driver-assistance systems as carmakers race to bring ‌autonomous features to market.",
                category: "partnership",
                tags: ["Stellantis","says","Wayve"],
                url: "https://www.thestar.com.my/tech/tech-news/2026/10/09/stellantis-ceo-says-wayve-tie-up-can-cut-self-driving-costs-development-time"
            },
            {
                date: "2026-10-09",
                title: "Stellantis CEO says Wayve tie-up can cut self-driving costs, development time",
                body: "Stellantis CEO Antonio Filosa said on Friday the automaker's partnership with British startup Wayve could help slash development times and costs for advanced driver-assistance systems as ​carmakers race to bring autonomous features to market.",
                category: "partnership",
                tags: ["Stellantis","says","Wayve"],
                url: "https://www.reuters.com/business/autos-transportation/stellantis-ceo-says-wayve-tie-up-can-cut-self-driving-costs-development-time-2026-10-09/"
            },
            {
                date: "2026-10-04",
                title: "Autonomous driving: VW works with Wayve instead of Nvidia",
                body: "The British startup Wayve has secured VW’s contract for autonomous driving technologies. It beat out Nvidia and also cooperates with Mercedes.",
                category: "launch",
                tags: ["Autonomous","driving","works"],
                url: "https://www.heise.de/en/news/Autonomous-driving-VW-works-with-Wayve-instead-of-Nvidia-11475414.html"
            },
            {
                date: "2026-09-03",
                title: "Londoners can hail a limited Uber Wayve robotaxi after new trial starts",
                body: "Uber customers can now ride Wayve self-driving robotaxis in London as part of a trial using electric Ford Mustang Mach-E autonomous vehicles.",
                category: "launch",
                tags: ["Londoners","hail","limited"],
                url: "https://metro.co.uk/2026/09/03/londoners-can-hail-a-limited-uber-wayve-robotaxi-new-trial-starts-29527627/"
            },
            {
                date: "2026-09-03",
                title: "Wayve, Uber Launch London’s 1st Self-Driving Taxis With Human Safety Drivers",
                body: "Wayve and Uber have launched London’s first self-driving taxi fleet, with human safety drivers supervising the vehicles. Passengers booking UberX, Uber Electric or Uber Comfort may be matched with an autonomous Ford Mustang Mach-E at no extra cost. The rollout is part of plans to expand Wayve-powered vehicles across 12 global markets.",
                category: "launch",
                tags: ["Wayve","Uber","Launch"],
                url: "https://www.freepressjournal.in/business/wayve-uber-launch-londons-1st-self-driving-taxis-with-human-safety-drivers"
            },
            {
                date: "2026-09-03",
                title: "Uber's robotaxis hit London streets",
                body: "Uber has introduced autonomous rides in London through a partnership with Wayve, featuring Ford Mustang Mach-E vehicles equipped with self-driving technology.",
                category: "partnership",
                tags: ["Ubers","robotaxis","London"],
                url: "https://www.newsbytesapp.com/news/auto/uber-launches-robotaxis-in-london/story"
            },
            {
                date: "2026-08-06",
                title: "TfL greenlights Wayve's autonomous vehicles in the City",
                body: "Transport for London (TfL) has granted British autonomous driving firm Wayve a licence to operate their cars in the City, a move which will see robotaxis will make their first appearance in London later this year.",
                category: "tech",
                tags: ["greenlights","Wayves","autonomous"],
                url: "https://www.cityam.com/tfl-greenlights-wayves-autonomous-vehicles-in-the-city/"
            },
            {
                date: "2026-08-05",
                title: "‘Leicester Square, please guv’: Self-driving taxis cleared for London streets ‘later this summer’",
                body: "Wayve Uber wins first minicab licence for autonomous cabs from TfL but vehicles will have a safety driver (at first)",
                category: "safety",
                tags: ["Leicester","Square","please"],
                url: "https://www.theguardian.com/technology/2026/aug/05/self-driving-taxis-approved-london-summer-2026-wayve-uber"
            },
            {
                date: "2026-07-30",
                title: "LSEG boss hails ‘growing momentum’ of Pisces as profit soars",
                body: "Autonomous driving startup Wayve became one of the first companies to use LSEG's Pisces venue for its employee secondary share sale",
                category: "funding",
                tags: ["LSEG","boss","hails"],
                url: "https://www.cityam.com/lseg-boss-hails-growing-momentum-of-pisces-as-profit-soars/"
            },
            {
                date: "2026-07-01",
                title: "Wayve courts automakers with AI driving system that learns like humans",
                body: "July 1 (Reuters) - Autonomous-driving startup Wayve is riding a tide of ⁠investor interest.",
                category: "funding",
                tags: ["Wayve","courts","automakers"],
                url: "https://www.thestar.com.my/tech/tech-news/2026/07/01/wayve-courts-automakers-with-ai-driving-system-that-learns-like-humans"
            },
            {
                date: "2026-07-01",
                title: "Wayve courts automakers with AI driving system that learns like humans",
                body: "Wayve, a London-based innovator, is transforming the landscape of autonomous driving with its cutting-edge AI-driven machine learning framework that garners impressive investment interest. Unlike conventional strategies, Wayve's model emulates human judgment, converting sensor inputs into real-time driving choices. This forward-thinking technology, also embraced by Tesla, aspires for seamless integration across various vehicle types and urban settings, ensuring quick adaptability even in intrica",
                category: "funding",
                tags: ["Wayve","courts","automakers"],
                url: "https://economictimes.indiatimes.com/tech/artificial-intelligence/wayve-courts-automakers-with-ai-driving-system-that-learns-like-humans/articleshow/132112344.cms"
            },
            {
                date: "2026-07-01",
                title: "Wayve courts automakers with AI driving system that learns like humans",
                body: "Autonomous-driving startup Wayve is riding a tide of investor interest. \nThe London-based company has pulled in $2.8 billion from a roster of investors and strategic partners that...",
                category: "funding",
                tags: ["Wayve","courts","automakers"],
                url: "https://www.marketscreener.com/news/wayve-courts-automakers-with-ai-driving-system-that-learns-like-humans-ce7f5fddd18ff124"
            },
            {
                date: "2026-06-09",
                title: "Uber and Wayve open waitlist for London robotaxis",
                body: "Uber is partnering with British autonomous driving firm Wayve, whose technology has been tested on London’s streets since 2018.",
                category: "partnership",
                tags: ["Uber","Wayve","open"],
                url: "https://www.cityam.com/uber-and-wayve-open-waitlist-for-london-robotaxis/"
            },
            {
                date: "2026-05-21",
                title: "Jeep, Ram, and Dodge Vehicles Could Soon Come Equipped With Wayve’s Self-Driving Tech",
                body: "Stellantis announced a new partnership with UK autonomous driving startup Wayve.",
                category: "partnership",
                tags: ["Jeep","Dodge","Vehicles"],
                url: "https://gizmodo.com/jeep-ram-and-dodge-vehicles-could-soon-come-equipped-with-wayves-self-driving-tech-2000762218"
            },
            {
                date: "2026-05-21",
                title: "Stellantis, Wayve target 2028 driver-assist launch",
                body: "Stellantis and British autonomous driving startup Wayve said on Thursday they had formed a strategic partnership to bring Wayve's artificial intelligence driving software into the carmaker's STLA...",
                category: "partnership",
                tags: ["Stellantis","Wayve","target"],
                url: "https://www.marketscreener.com/news/stellantis-wayve-target-2028-driver-assist-launch-ce7f5adedd80f522"
            },
            {
                date: "2026-04-15",
                title: "Wayve lands AMD, Arm and Qualcomm cash as UK self-driving push gathers pace",
                body: "British autonomous driving firm Wayve has secured a further $60m (£44.2m) from chip giants AMD, Arm and Qualcomm Ventures",
                category: "tech",
                tags: ["Wayve","lands","Qualcomm"],
                url: "https://www.cityam.com/wayve-lands-amd-arm-and-qualcomm-cash-as-uk-self-driving-push-gathers-pace/"
            },
            {
                date: "2026-04-15",
                title: "Wayve bags AMD, Arm and Qualcomm cash as AV push accelerates",
                body: "British autonomous driving firm Wayve has secured $60m from chip giants AMD, Arm, and Qualcomm Ventures, amid its AI driving push",
                category: "tech",
                tags: ["Wayve","bags","Qualcomm"],
                url: "https://www.cityam.com/wayve-bags-amd-arm-and-qualcomm-cash-as-av-push-accelerates/"
            },
            {
                date: "2026-03-12",
                title: "Uber, Wayve, and Nissan have robotaxi plans in Japan.",
                body: "The companies aim to launch a pilot program in Tokyo by late 2026, allowing Uber riders to book robotaxis based on the Nissan Leaf EV, powered by Wayve’s autonomous driving tech. In its press release, Uber said:\n> “The announcement reinforces a shared ambition to scale safe, intelligent autonomous mobility globally, by combining Wayve’s AI technology, Nissan’s cutting-edge vehicles and Uber’s network, the partners aim to bring autonomous mobility to more cities.”",
                category: "partnership",
                tags: ["Uber","Wayve","Nissan"],
                url: "https://www.theverge.com/transportation/893514/uber-wayve-and-nissan-have-robotaxi-plans-in-japan"
            },
            {
                date: "2026-03-12",
                title: "Uber plans Tokyo robotaxi trial with Nissan and Britain's Wayve",
                body: "Uber announced Thursday its first robotaxi partnership in Japan, teaming up with Nissan and British artificial intelligence autonomous driving startup Wayve for a trial this year in Tokyo. Companies worldwide, from Alphabet subsidiary Waymo to Tesla and China's Apollo Go, are racing to roll out self-driving taxi services, although the…",
                category: "partnership",
                tags: ["Uber","plans","Tokyo"],
                url: "https://japantoday.com/category/tech/uber-plans-tokyo-robotaxi-trial-with-nissan-and-britain's-wayve"
            },
            {
                date: "2026-03-12",
                title: "Uber plans Tokyo robotaxi trial with Nissan and Britain's Wayve",
                body: "Uber announced Thursday its first robotaxi partnership in Japan, teaming up with Nissan and British artificial intelligence autonomous driving startup Wayve for a trial this year in Tokyo. Companies worldwide, from Alphabet subsidiary Waymo to Tesla and China's Apollo Go, are racing to roll out self-driving taxi services, although the…",
                category: "partnership",
                tags: ["Uber","plans","Tokyo"],
                url: "https://japantoday.com/category/tech/uber-plans-tokyo-robotaxi-trial-with-nissan-and-britain%27s-wayve"
            },
            {
                date: "2026-02-25",
                title: "Wayve Raises $1.2B at $8.6B Valuation for Global Autonomy Platform",
                body: "UK-based Wayve raised $1.2 billion in a Series D round at an $8.6 billion valuation, with total commitments of $1.5 billion from Microsoft, NVIDIA, Uber, Mercedes-Benz, Nissan, and Stellantis. The funding will deploy commercial robotaxi trials in 2026 and consumer autonomy software from 2027.",
                category: "funding",
                tags: ["$1.5B", "Series D", "$8.6B Valuation"],
                url: "https://tech.eu/2026/02/25/wayve-raises-12b-at-86b-valuation-to-scale-embodied-ai-for-autonomous-driving/"
            },
            {
                date: "2025-12-18",
                title: "Wayve Launches GAIA-3 World Model for AV Evaluation",
                body: "Wayve released GAIA-3, the third generation of its generative world model designed to accelerate evaluation and validation of autonomous driving AI. The model generates photorealistic driving scenarios for testing without real-world data collection.",
                category: "tech",
                tags: ["GAIA-3", "World Model", "Simulation"],
                url: "https://wayve.ai/press/wayve-launches-gaia3/"
            },
            {
                date: "2025-10-08",
                title: "Wayve and Uber Partner to Launch L4 Autonomy Trials in the UK",
                body: "Wayve and Uber announced a partnership to launch Level 4 autonomous ride-hailing trials in London, with Uber committing additional capital for multi-year deployments. The companies plan to scale Wayve-powered robotaxis to more than 10 markets globally.",
                category: "partnership",
                tags: ["Uber", "London", "L4 Trials"],
                url: "https://wayve.ai/press/wayve-uber-l4-autonomy-trials/"
            },
            {
                date: "2025-06-15",
                title: "Wayve Becomes First AV Company to Drive Zero-Shot in 500+ Cities",
                body: "Wayve achieved the milestone of driving autonomously in over 500 cities across Europe, North America, and Japan in a single year — all without retraining or HD mapping for each new location. The feat validates Wayve's end-to-end AI approach to generalized driving.",
                category: "launch",
                tags: ["500 Cities", "Zero-Shot", "Global"],
                url: "https://wayve.ai/company/"
            },
            {
                date: "2024-05-06",
                title: "Wayve Raises $1B Series C Led by SoftBank",
                body: "Wayve raised over $1 billion in a Series C round led by SoftBank, with participation from Microsoft and NVIDIA. The funding made it the largest ever AV investment in Europe and funded the company's expansion from the UK to the U.S. and Japan.",
                category: "funding",
                tags: ["$1B", "SoftBank", "Series C"],
                url: "https://techcrunch.com/2024/05/06/wayve-raises-1-billion-led-by-softbank-to-take-self-driving-to-cars-and-robots/"
            }
        ]
    },
    {
        id: "kodiak",
        name: "Kodiak Robotics",
        color: "#E85D04",
        news: [
            {
                date: "2026-03-16",
                title: "Kodiak AI Scales Autonomous Trucking with NVIDIA Drive Hyperion",
                body: "Kodiak AI announced that NVIDIA technology will help power its next-generation autonomous-driving solution, intending to accelerate deployment and scaling of driverless vehicles with the NVIDIA Drive Hyperion architecture.",
                category: "tech",
                tags: ["NVIDIA", "Hyperion", "Next-Gen"],
                url: "https://roboticsandautomationnews.com/2026/03/16/kodiak-ai-scales-autonomous-driving-with-nvidia-drive-hyperion-platform/99742/"
            },
            {
                date: "2026-01-07",
                title: "Kodiak and Bosch Partner to Scale Autonomous Trucking Hardware",
                body: "Kodiak announced an agreement with Bosch to collaborate on and scale the manufacturing of a production-grade, redundant autonomous platform. A Kodiak Driver-powered autonomous truck was on display at CES 2026 in the Bosch booth.",
                category: "partnership",
                tags: ["Bosch", "CES 2026", "Production"],
                url: "https://kodiak.ai/news/kodiak-bosch-scale-autonomous-trucking-hardware"
            },
            {
                date: "2025-12-15",
                title: "Kodiak AI Goes Public on Nasdaq, Valued at $2.5 Billion",
                body: "Kodiak Robotics made its public debut on the Nasdaq exchange after combining with Ares Acquisition Corporation II, securing more than $275 million in funding. The company is valued at approximately $2.5 billion.",
                category: "funding",
                tags: ["Nasdaq", "IPO", "$2.5B Valuation"],
                url: "https://finance.yahoo.com/news/kodiak-ai-now-public-company-140000722.html"
            },
            {
                date: "2025-11-15",
                title: "Kodiak Reaches 78% Autonomous Readiness for Long-Haul Trucking",
                body: "Kodiak's ARM (Autonomous Readiness Maturity) for long-haul autonomous trucking reached 78%, with the company anticipating launching long-haul driverless operations in the second half of 2026.",
                category: "tech",
                tags: ["ARM 78%", "Long-Haul", "2026 Target"],
                url: "https://kodiak.ai/news/best-of-2025"
            },
            {
                date: "2025-09-30",
                title: "Kodiak Deploys 20 Driverless Trucks with Over 3 Million Autonomous Miles",
                body: "By end of 2025, the Kodiak Driver was deployed in 20 trucks with over 5,200 hours of paid driverless service and more than 3 million autonomous miles — making Kodiak the only company providing driverless service on customer-owned Class 8 trucks with no humans in the cab.",
                category: "launch",
                tags: ["20 Trucks", "3M Miles", "No Human in Cab"],
                url: "https://kodiak.ai/news/best-of-2025"
            },
            {
                date: "2025-06-10",
                title: "Roush Delivers First Kodiak Driver-Powered Autonomous Truck",
                body: "Roush delivered the first Kodiak Driver-powered autonomous truck to a customer, with plans to scale production into the hundreds of trucks by end of 2026.",
                category: "launch",
                tags: ["Roush", "First Delivery", "Scale-Up"],
                url: "https://kodiak.ai/news/the-first-truck-was-delivered-to-kodiak-customer-a"
            }
        ]
    },
    {
        id: "nuro",
        name: "Nuro",
        color: "#00C853",
        news: [
            {
                date: "2026-09-17",
                title: "Lucid scores another robotaxi deal.",
                body: "The EV company announced plans to sell 25,000 vehicles to Estonia-based mobility company Bolt for a robotaxi service in Europe. The robotaxi will be based on Lucid’s upcoming midsized Cosmos vehicle and will be Level 4 capable. This is Lucid’s second major robotaxi deal, after announcing plans to deploy 20,000 vehicles with Uber and Nuro in the US. With Lucid burning cash and facing heavy market pressure, these types of deals are a possible bridge to a more secure financial future.\n[Link: Lucid ",
                category: "partnership",
                tags: ["Lucid","scores","another"],
                url: "https://www.theverge.com/transportation/996904/lucid-scores-another-robotaxi-deal"
            },
            {
                date: "2026-06-17",
                title: "Lucid Eyes Robotaxi Growth With Uber-Nuro Partnership",
                body: "Lucid shares announced a 2027 Houston robotaxi launch with Uber and Nuro, using Gravity SUVs and Level 4 autonomous technology for scalable mobility services.",
                category: "partnership",
                tags: ["Lucid","Eyes","Robotaxi"],
                url: "https://www.benzinga.com/markets/mid-cap/26/06/53256633/lucid-eyes-robotaxi-growth-with-uber-nuro-partnership"
            },
            {
                date: "2026-05-16",
                title: "Lucid's Robotaxi Ambitions Advance As Executive Takes First Ride In Uber-Nuro Partnership Vehicle",
                body: "Lucid's robotaxi partnership with Uber and Nuro moved closer to launch after executive Nick Twork shared his first autonomous ride experience.",
                category: "partnership",
                tags: ["Lucids","Robotaxi","Ambitions"],
                url: "https://www.benzinga.com/markets/equities/26/05/52623047/lucids-robotaxi-ambitions-advance-as-executive-takes-first-ride-in-uber-nuro-partnership-vehicle"
            },
            {
                date: "2026-05-08",
                title: "Nuro Secures California Driverless Permit as Tesla (TSLA) Robotaxis Remain Supervised",
                body: "Autonomous vehicle startup Nuro has secured two important California permits that move its Lucid (LCID) Gravity robotaxi program with Uber (UBER...",
                category: "launch",
                tags: ["Nuro","Secures","California"],
                url: "https://markets.businessinsider.com/news/stocks/nuro-secures-california-driverless-permit-as-tesla-tsla-robotaxis-remain-supervised-1036132231"
            },
            {
                date: "2026-05-07",
                title: "California Driverless Permit Approval Pushes Nuro Closer to Uber Robotaxi Launch",
                body: "The California Department of Motor Vehicles has modified Nuro‘s existing driverless autonomous vehicle permit to authorize testing of Lucid…",
                category: "launch",
                tags: ["California","Driverless","Permit"],
                url: "https://www.business2community.com/business-news/california-driverless-permit-nuro-uber-robotaxi/"
            },
            {
                date: "2026-03-12",
                title: "U.S. self-driving startup Nuro begins testing in Tokyo",
                body: "While Tokyo is becoming a test bed for the world’s leading robotaxi ventures, Japan is lagging when it comes to regulatory framework for autonomous vehicles.",
                category: "launch",
                tags: ["selfdriving","startup","Nuro"],
                url: "https://www.japantimes.co.jp/business/2026/03/12/companies/nuro-self-driving-tokyo/"
            },
            {
                date: "2026-01-06",
                title: "Lucid, Nuro, and Uber Unveil Global Robotaxi at CES 2026",
                body: "Nuro, Lucid Motors, and Uber unveiled a jointly developed robotaxi at CES 2026 based on the Lucid Gravity SUV platform. Uber plans to purchase and operate 20,000+ Lucid vehicles equipped with Nuro Driver autonomous technology over six years.",
                category: "partnership",
                tags: ["CES 2026", "Lucid", "Uber 20K"],
                url: "https://www.nuro.ai/blog/lucid-nuro-uber-robotaxi-ces-2026"
            },
            {
                date: "2025-08-15",
                title: "Nuro Raises $203M from Uber and NVIDIA at $6B Valuation",
                body: "Nuro raised $203 million in a late-stage funding round from Uber, NVIDIA, and returning backers, valuing the company at $6 billion. The funding supports Nuro's pivot from delivery robots to licensing its autonomous driving platform.",
                category: "funding",
                tags: ["$203M", "Uber", "NVIDIA"],
                url: "https://sacra.com/c/nuro/"
            },
            {
                date: "2025-05-10",
                title: "Nuro Begins Autonomous Testing on Las Vegas Strip",
                body: "Nuro began on-road autonomous testing on the Las Vegas Strip, marking a key milestone in validating its Nuro Driver technology for ride-hailing applications. The testing supports the company's planned robotaxi launch with Uber in 2026.",
                category: "launch",
                tags: ["Las Vegas", "Testing", "Nuro Driver"],
                url: "https://www.nuro.ai/press"
            },
            {
                date: "2025-04-09",
                title: "Nuro's $106M Raise Backs Shift from Delivery Bots to Licensing",
                body: "Nuro raised $106 million to fund its strategic shift from operating its own delivery robot fleet to licensing its autonomous driving software to automakers, suppliers, and mobility providers for Level 4 robotaxis and personal vehicles.",
                category: "funding",
                tags: ["$106M", "Pivot", "Licensing"],
                url: "https://techcrunch.com/2025/04/09/nuros-106m-raise-backs-its-shift-from-delivery-robots-to-licensing-autonomy-tech/"
            },
            {
                date: "2024-09-18",
                title: "Nuro Launches 'Autonomy for All' Business Model Expansion",
                body: "Nuro announced its expanded business model under the banner 'Autonomy for All,' licensing its Nuro Driver AI technology to enable robotaxis, personally owned autonomous vehicles, and driverless goods delivery for third parties.",
                category: "expansion",
                tags: ["Autonomy for All", "Business Model", "Platform"],
                url: "https://www.nuro.ai/blog/autonomy-for-all-nuro-expands-business-model-to-all-roads-all-rides"
            }
        ]
    }
];
