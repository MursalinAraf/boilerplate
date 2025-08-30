module Resources
  class AuthApi < Grape::API
    format :json
    helpers AuthHelpers

    resource :auth do
      desc 'Register'
      params do
        requires :email, type: String
        requires :password, type: String
      end
      post :register do
        user = User.new(email: params[:email], password: params[:password])
        if user.save
          { token: encode_token(user_id: user.id), user: Entities::UserEntity.represent(user) }
        else
          error!(user.errors.full_messages, 422)
        end
      end

      desc 'Login'
      params do
        requires :email, type: String
        requires :password, type: String
      end
      post :login do
        user = User.find_by(email: params[:email])
        if user&.authenticate(params[:password])
          { token: encode_token(user_id: user.id), user: Entities::UserEntity.represent(user) }
        else
          error!({ error: 'Invalid credentials' }, 401)
        end
      end
    end
  end
end
