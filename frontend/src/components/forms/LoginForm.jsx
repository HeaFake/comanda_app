import { useForm, Controller } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import { TextField, Button, Box, Typography, Paper, Avatar } from '@mui/material';
import { RestaurantMenu as MenuIcon } from '@mui/icons-material';
import useValidationRules from "../../hooks/useValidationRules";
import { useMasks } from "../../hooks/useMasks";
const LoginForm = () => {
    const validationRules = useValidationRules();
    const { applyCpfMask, cleanCpf } = useMasks();
    // hook para gerenciar o formulário
    // useForm é usado para gerenciar o estado do formulário, como os valores dos campos e as validações.
    // retorna um objeto com várias propriedades e métodos, como control, handleSubmit, reset e formState.
    // register é usado para registrar os campos do formulário no gerenciador do react-hook-form.
    // handleSubmit é uma função que lida com o envio do formulário e valida os dados.
    // formState é um objeto que contém o estado do formulário, como erros de validação e se o formulário está sendo enviado.
    const { control, handleSubmit, formState: { errors } } = useForm();
    // useAuth é um hook personalizado que fornece acesso ao contexto de autenticação
    // login é uma função que realiza o login do usuário
    const { login } = useAuth();
    // função que chama o login do AuthContext ao enviar o formulário
    const onSubmit = (data) => {
        const { cpf, senha } = data;
        login(cpf, senha);
    };
    // renderização do componente
    return (
        <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #daa7c8 0%, #f181c8 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
            <Paper elevation={8} sx={{ p: 4, maxWidth: 400, width: '100%', borderRadius: 3, background: 'rgba(241, 241, 241, 0.95)', backdropFilter: 'blur(10px)' }}>
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Avatar sx={{ width: 64, height: 64, bgcolor: '#b786b7', mx: 'auto', mb: 2 }}>
                        <MenuIcon sx={{ fontSize: 32 }} />
                    </Avatar>
                    <Typography variant="h4" component="h1" sx={{
                        fontWeight: 700, background: 'linear-gradient(135deg, #752a50 0%, #752a50 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor:

                            'transparent', backgroundClip: 'text', mb: 1
                    }}>

                        Pastel Rosa Sonho
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Faça login para acessar o sistema
                    </Typography>
                </Box>
                {/* Formulário */}
                <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                    <Controller
                        name="cpf"
                        control={control}
                        rules={validationRules.cpf}
                        defaultValue=""
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="CPF"
                                fullWidth
                                margin="normal"
                                error={!!errors.cpf}
                                helperText={errors.cpf?.message}
                                onChange={(e) => {
                                    const value = cleanCpf(e.target.value);
                                    field.onChange(value);
                                }}
                                value={field.value ? applyCpfMask(field.value) : ''}
                                inputProps={{ maxLength: 14 }}
                            />
                        )}
                    />
                    <Controller
                        name="senha" control={control} defaultValue=""
                        rules={validationRules.senha}
                        render={({ field }) => (
                            <TextField
                                {...field} fullWidth label="Senha" type="password" margin="normal"
                                error={!!errors.senha}
                                helperText={errors.senha?.message}
                                sx={{ mb: 3 }}
                            />
                        )}
                    />

                    <Button type="submit" variant="contained" fullWidth size="large" sx={{
                        py: 1.5, background: 'linear-gradient(135deg, #f7bce4 0%, #e4bdde 100%)', '&:hover': {
                            background: 'linear-gradient(135deg, #df89c0 0%, #9b416e 100%)' } }}>

                    Entrar
                </Button>
        </Box>
</Paper >
</Box >
);
};
export default LoginForm;