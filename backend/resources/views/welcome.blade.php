<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#f5f3ed">
    <title>STAYFLOW API</title>
    <style>
        :root {
            color-scheme: light;
            font-family: Arial, Helvetica, sans-serif;
            background: #f5f3ed;
            color: #24302b;
        }

        body {
            min-height: 100vh;
            margin: 0;
            display: grid;
            place-items: center;
            padding: 24px;
        }

        main {
            width: min(100%, 620px);
            padding: 40px;
            border: 1px solid #e4e0d7;
            border-radius: 18px;
            background: #fff;
            box-shadow: 0 18px 50px rgb(36 48 43 / 8%);
        }

        .eyebrow {
            margin: 0 0 12px;
            color: #837765;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 0.16em;
        }

        h1 {
            margin: 0;
            font-family: Georgia, 'Times New Roman', serif;
            font-size: clamp(36px, 7vw, 54px);
            font-weight: 400;
        }

        .intro {
            margin: 16px 0 28px;
            color: #65716b;
            line-height: 1.7;
        }

        .links {
            display: grid;
            gap: 12px;
        }

        a {
            display: flex;
            justify-content: space-between;
            gap: 20px;
            padding: 15px 17px;
            border: 1px solid #e4e0d7;
            border-radius: 10px;
            color: inherit;
            text-decoration: none;
        }

        a:hover {
            border-color: #b7a88c;
            background: #faf9f6;
        }

        a span {
            color: #837765;
        }

        @media (max-width: 520px) {
            main {
                padding: 28px 22px;
            }
        }
    </style>
</head>
<body>
    <main>
        <p class="eyebrow">STAYFLOW · HOTEL MANAGEMENT</p>
        <h1>Backend is ready.</h1>
        <p class="intro">
            The Laravel API is running. Use the links below to open the guest
            website or check the main service endpoints.
        </p>

        <nav class="links" aria-label="STAYFLOW services">
            <a href="http://localhost:5173">
                Guest website
                <span>Open frontend →</span>
            </a>
            <a href="/api/rooms">
                Available rooms
                <span>View API response →</span>
            </a>
            <a href="/up">
                Application health
                <span>Check status →</span>
            </a>
        </nav>
    </main>
</body>
</html>
