import { mensagemDeErro } from '@/api/client';
import { cadastrar } from '@/auth/sessao';
import { Button } from '@/components/button';
import { FormScreen } from '@/components/form-screen';
import { TextField } from '@/components/text-field';
import { colors, fonts } from '@/theme';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, Text } from 'react-native';
import { z } from 'zod';

const schema = z.object({
  nome: z.string().trim().min(1, 'Informe seu nome').max(80, 'Máximo de 80 caracteres'),
  email: z.string().trim().pipe(z.email('Email inválido')),
  telefone: z
    .string()
    .transform((valor) => valor.replace(/\D/g, ''))
    .pipe(z.string().max(20, 'Telefone longo demais'))
    .transform((valor) => valor || undefined),
  senha: z.string().min(8, 'Mínimo de 8 caracteres').max(72, 'Máximo de 72 caracteres'),
});

type Campos = z.input<typeof schema>;
type Dados = z.output<typeof schema>;

export default function Cadastro() {
  const { control, handleSubmit, formState } = useForm<Campos, unknown, Dados>({
    resolver: zodResolver(schema),
    defaultValues: { nome: '', email: '', telefone: '', senha: '' },
  });
  const cadastro = useMutation({ mutationFn: cadastrar });
  const enviar = handleSubmit((dados) => cadastro.mutate(dados));

  return (
    <FormScreen title="Criar conta" subtitle="Leva menos de um minuto">
      <Controller
        control={control}
        name="nome"
        render={({ field }) => (
          <TextField
            label="Nome"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={formState.errors.nome?.message}
            autoCapitalize="words"
            autoComplete="name"
            textContentType="name"
          />
        )}
      />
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
        name="telefone"
        render={({ field }) => (
          <TextField
            label="Telefone (opcional)"
            placeholder="(11) 99999-8888"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={formState.errors.telefone?.message}
            autoComplete="tel"
            keyboardType="phone-pad"
            textContentType="telephoneNumber"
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
            autoComplete="new-password"
            textContentType="newPassword"
            onSubmitEditing={() => enviar()}
          />
        )}
      />
      {cadastro.error ? <Text style={styles.erro}>{mensagemDeErro(cadastro.error)}</Text> : null}
      <Button title="Criar conta" loading={cadastro.isPending} onPress={() => enviar()} />
      <Button title="Já tenho conta" variant="ghost" onPress={() => router.back()} />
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
