import Link from "next/link"

import { Button } from "@venue/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@venue/ui/components/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@venue/ui/components/field"
import { Input } from "@venue/ui/components/input"
import { cn } from "@venue/ui/lib/utils"

type LoginFormProps = React.ComponentProps<"div"> & {
  // Бүртгүүлэх хуудасны хаяг. Admin-д бүртгэл байхгүй тул өгөхгүй.
  signupHref?: string
}

// Зөвхөн UI. Auth бэлэн болохоор илгээх логикийг апп-аас props-оор өгнө.
export function LoginForm({ className, signupHref, ...props }: LoginFormProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Нэвтрэх</CardTitle>
          <CardDescription>И-мэйл, нууц үгээ оруулна уу</CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">И-мэйл</FieldLabel>
                <Input id="email" type="email" autoComplete="email" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="password">Нууц үг</FieldLabel>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  required
                />
              </Field>
              <Field>
                <Button type="submit">Нэвтрэх</Button>
              </Field>
              {signupHref && (
                <FieldDescription className="text-center">
                  Бүртгэл байхгүй юу? <Link href={signupHref}>Бүртгүүлэх</Link>
                </FieldDescription>
              )}
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
