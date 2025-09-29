import { auth } from "@/lib/auth";
import { prismaInstance } from "@/lib/db";
import { querySchema } from "@/lib/queryParser";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";



export async function POST(request: NextRequest,
    { params }: { params: Promise<{ path: string[] }> }) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    try {
        const { path } = await params
        if (path?.length === 0) {
            return NextResponse.json("Api not found", { status: 404 })
        }

        const queryPath = "/" + path.join("/")
        const querySchemaAC: any = querySchema[queryPath]

        if (!querySchemaAC) {
            return NextResponse.json("Api not found", { status: 404 })
        }

        const body = await request.json()
        const { action, args } = body

        if (!action) {
            return NextResponse.json("Action not found", { status: 404 })
        }

        if (querySchemaAC.queries?.[action] === false) {
            return NextResponse.json("Method not allowed", { status: 405 })
        }

        if (!querySchemaAC.queries?.[action]) {
            console.log("public logic", action)
            console.log(querySchemaAC.queries)
            // @ts-ignore
            const result = await prismaInstance[querySchemaAC.model][action]({
                ...args
            })
            return NextResponse.json(result)
        }
        if (querySchemaAC.queries?.[action]) {
            const validate = querySchemaAC.queries[action]({ auth: session, args: args })
            if (validate.status !== 200) {
                return NextResponse.json(validate.result, { status: validate.status })
            }
            // @ts-ignore
            const result = await prismaInstance[querySchemaAC.model][action]({
                ...validate.result
            })
            return NextResponse.json(result)
        }

    } catch (error) {
        return NextResponse.json(error, { status: 500 })
    }
}