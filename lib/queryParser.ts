import { SessionType } from "./auth";

export const querySchema: any = {
    "/forum": { // api path
        model: "blog",
        queries: {
            findMany: ({ auth, args }: { auth: SessionType, args: any, }) => {

                if (auth?.user?.id) { // user is loggedin
                    let args_1 = { ...args }
                    args_1.where = {
                        ...(args?.where && args.where),
                        authorId: auth.user.id
                    }
                    args_1.select = {
                        ...(args?.select && args.select),
                        author: false,
                        authorId: false,
                        id: true
                    }
                    console.log({ args_1 })
                    return { status: 200, result: args_1 }

                } else {  // public logic
                    return { status: 403, result: "Unauthorised!" }
                }
            },
            findFirst: () => true,  // pass args to prisma
            findUnique: () => false // method not allowed
        }
    }
}