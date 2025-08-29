import React from 'react'

const Info = () => {
    return (
        <div className="p-5 space-y-6">
            <h1 className="text-2xl font-bold">Welcome to Next.js Navigation Hooks Demo</h1>

            <p>This project demonstrates how to use four important Next.js navigation hooks: <b>useRouter</b>, <b>usePathname</b>, <b>useParams</b>, and <b>useSearchParams</b>.</p>

            <div>
                <h2 className="text-xl font-semibold">How to see each hook in action:</h2>
                <ol className="list-decimal list-inside space-y-2">
                    <li>
                        <b>useRouter</b>: On this <i>Home</i> page, click the blue box labeled <i>&quot;Click here to navigate to /about&quot;</i>.
                        This uses <code>useRouter</code> to navigate programmatically to the About page.
                    </li>
                    <li>
                        <b>usePathname</b> and <b>useSearchParams</b>: Go to the <i>Navbar</i> component (usually visible on all pages).
                        It displays the current path using <code>usePathname</code> and shows any query parameters in the URL (like <code>?clr=red&shp=circle</code>) using <code>useSearchParams</code>.
                        Try adding query parameters in the URL bar to see them update live.
                    </li>
                    <li>
                        <b>useParams</b>: Navigate to a blog page with a dynamic route, for example <code>/blog/my-post</code>.
                        The <code>useParams</code> hook reads the <code>name</code> from the URL and displays it on the page.
                    </li>
                    <li>
                        <b>useRouter (again)</b>: On the <i>About</i> page, click the green box labeled <i>&quot;Click here to navigate to home page&quot;</i>.
                        This uses <code>useRouter</code> to navigate back to the Home page programmatically.
                    </li>
                </ol>
            </div>

            <p>Try these steps to see how each navigation hook works in practice!</p>
        </div>
    )
}

export default Info
