import { sleep } from "../../utils/sleep"

export async function wait(
  seconds: number
) {
  await sleep(seconds * 1000)
}