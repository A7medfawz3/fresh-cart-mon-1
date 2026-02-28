import NextAuth from "next-auth"
import {autOptions} from "../../../../../../auth"

const handler = NextAuth(autOptions)

export { handler as GET, handler as POST }