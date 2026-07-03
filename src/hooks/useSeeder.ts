import { ExpoSQLiteDatabase } from "drizzle-orm/expo-sqlite";
import { useEffect, useState } from "react";
import seedAll from "../../db/seeds";

export default function useSeeder(db: ExpoSQLiteDatabase) {

    const [success, setSuccess] = useState(false)
    const [error, setError] = useState<any>()

    useEffect(() => {

        seedAll(db).then(res => {
            setSuccess(true)
        })
        .catch(e => setError(e))

    },[])

    return { success, error }
}