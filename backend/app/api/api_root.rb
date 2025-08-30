require Rails.root.join("app/api/resources/auth_api")

class ApiRoot < Grape::API
  format :json
  prefix :api

  mount Resources::AuthApi
  mount Resources::UsersApi

  resource :health do
    get { { status: 'ok' } }
  end
end