/**  
 * THEORY: 'use server' DIRECTIVE  
 * - MUST be at the top of server action files/functions  
 * - Ensures code ONLY runs on server (never exposed to client)  
 * - Provides automatic security:  
 *   - Prevents client-side execution of sensitive logic  
 *   - Protects database credentials and file system access  
 * - Required for all Next.js Server Actions  
 */

'use server' // Critical directive - marks this file as server-only code

import fs from 'fs/promises' // Node.js file system module (only works on server)



/**  
 * THEORY: SERVER ACTION IMPLEMENTATION  
 * - Async function that processes form data on server  
 * - Receives FormData object automatically from client form submission  
 * - Has direct access to server resources (filesystem, DBs, etc.)  
 * - No API route needed - called directly from client components  
 */

export const submitAction = async (e) => {

    // Extract form data (sent automatically from client form)
    const username = e.get('uname') // Gets value from form input with name="uname"
    const password = e.get('pass')  // Gets value from form input with name="pass"

    console.log(username, '|', password) // Logs to SERVER console (in terminal)



    /**  
     * THEORY: SERVER-SIDE OPERATIONS  
     * - Safely accesses filesystem (would be HUGE security risk if done client-side)  
     * - No CORS or fetch needed - direct server resource access  
     * - Automatically inherits server-level error handling  
     */

    await fs.appendFile('users.txt', `Username: ${username}     Password: ${password}\n`)
    // Creates/updates users.txt file in project root
    // await ensures operation completes before response is sent

}

/**  
 * BENEFITS OF THIS APPROACH:  
 * 1. Security - Credentials never exposed to client  
 * 2. Simplicity - No API routes to maintain  
 * 3. Performance - Runs on server (no client JS bundle impact)  
 * 4. Progressive Enhancement - Works even if JavaScript is disabled  
 */
