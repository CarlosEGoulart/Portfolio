<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="utf-8">
    <title>Nova mensagem pelo portfólio</title>
</head>
<body style="margin:0;padding:24px;background:#f4f4f5;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#18181b;">
    <table role="presentation" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;border:1px solid #e4e4e7;">
        <tr>
            <td style="padding:24px 28px;border-bottom:1px solid #e4e4e7;">
                <h1 style="margin:0;font-size:18px;">Nova mensagem pelo portfólio</h1>
            </td>
        </tr>
        <tr>
            <td style="padding:24px 28px;">
                <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;font-size:14px;line-height:1.6;">
                    <tr>
                        <td style="padding:4px 0;width:90px;color:#71717a;">Nome</td>
                        <td style="padding:4px 0;font-weight:600;">{{ $name }}</td>
                    </tr>
                    <tr>
                        <td style="padding:4px 0;color:#71717a;">E-mail</td>
                        <td style="padding:4px 0;"><a href="mailto:{{ $email }}" style="color:#2563eb;">{{ $email }}</a></td>
                    </tr>
                    @if ($subject)
                        <tr>
                            <td style="padding:4px 0;color:#71717a;">Assunto</td>
                            <td style="padding:4px 0;font-weight:600;">{{ $subject }}</td>
                        </tr>
                    @endif
                </table>

                <div style="margin-top:20px;padding:16px;background:#fafafa;border-left:3px solid #2563eb;border-radius:6px;white-space:pre-wrap;">{{ $body }}</div>
            </td>
        </tr>
        <tr>
            <td style="padding:16px 28px;border-top:1px solid #e4e4e7;color:#a1a1aa;font-size:12px;">
                Enviado pelo formulário de contato de carlosgoulart.stream
            </td>
        </tr>
    </table>
</body>
</html>
