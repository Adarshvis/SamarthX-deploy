import { getPayloadHMR } from '@payloadcms/next/utilities'

export const GET = async () => {
  // Use Payload's virtual config alias to ensure sanitized config
  const config = (await import('@payload-config')).default as any
  const payload = await getPayloadHMR({ config })
  return Response.json({ message: 'This is an example of a custom route.' })
}
