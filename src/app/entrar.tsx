import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Link } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, Text } from 'react-native';
import { z } from 'zod';

import { mensagemDeErro } from '@/api/client';
import { entrar } from '@/auth/sessao';
import { Button } from '@/components/button';
import { FormScreen } from '@/components/form-screen';
import { TextField } from '@/components/text-field';
import { colors, fonts } from '@/theme';

const schema = z.object({
  // o teclado do iOS costuma pôr um espaço depois do email sugerido
  email: z.string().trim().pipe(z.email('Email inválido')),
  senha: z.string().min(1, 'Informe a senha'),
});

type Campos = z.input<typeof schema>;
type Dados = z.output<typeof schema>;

export default function Entrar() {
  const { control, handleSubmit, formState } = useForm<Campos, unknown, Dados>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', senha: '' },
  });
  const login = useMutation({
    mutationFn: ({ email, senha }: Dados) => entrar(email, senha),
  });
  const enviar = handleSubmit((dados) => login.mutate(dados));

  return (
    <FormScreen title="Entrar" subtitle="Acesse para agendar e ver seus horários.">
      <Controller
        control={control}
        name="email"
        render={({ field }) => (
          <TextField
            label="Email"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={formState.errors.email?.message}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
          />
        )}
      />
      <Controller
        control={control}
        name="senha"
        render={({ field }) => (
          <TextField
            label="Senha"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={formState.errors.senha?.message}
            secureTextEntry
            autoComplete="current-password"
            textContentType="password"
            onSubmitEditing={() => enviar()}
          />
        )}
      />

      {login.error ? <Text style={styles.erro}>{mensagemDeErro(login.error)}</Text> : null}

      <Button title="Entrar" loading={login.isPending} onPress={() => enviar()} />
      <Link href="/cadastro" asChild>
        <Button title="Criar conta" variant="ghost" />
      </Link>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  erro: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.warning,
    textAlign: 'center',
  },
});
