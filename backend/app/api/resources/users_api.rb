module Resources
  class UsersApi < Grape::API
    format :json
    helpers AuthHelpers

    resource :users do
      before { authenticate! }

      desc 'Get current user'
      get :me do
        present current_user, with: Entities::UserEntity
      end
    end
  end
end
